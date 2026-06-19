"use client";

import { useEffect, useMemo, useState, useCallback } from "react";
import { freshState, review, isDue, previewInterval } from "../lib/srs";
import { saveProgress } from "../lib/storage";
import { speakGerman, speechSupported } from "../lib/speech";

const LEVELS = ["A1", "A2", "B1"];
const GRADES = [
  { g: 0, label: "Again", cls: "again" },
  { g: 1, label: "Hard", cls: "hard" },
  { g: 2, label: "Good", cls: "good" },
  { g: 3, label: "Easy", cls: "easy" },
];
const NEW_PER_SESSION = 20;

export default function VocabTab({ allWords, progress, setProgress, level, setLevel }) {
  const [queue, setQueue] = useState([]);
  const [idx, setIdx] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [sessionDone, setSessionDone] = useState(0);
  const canSpeak = speechSupported();

  const levelWords = useMemo(
    () => allWords.filter((w) => w.level === level),
    [allWords, level]
  );

  const buildQueue = useCallback(
    (prog) => {
      const due = [];
      const fresh = [];
      for (const w of levelWords) {
        const st = prog[w.id];
        if (!st) fresh.push(w);
        else if (isDue(st)) due.push(w);
      }
      return [...due, ...fresh.slice(0, NEW_PER_SESSION)];
    },
    [levelWords]
  );

  useEffect(() => {
    setQueue(buildQueue(progress));
    setIdx(0);
    setRevealed(false);
    setSessionDone(0);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [level, allWords]);

  const current = queue[idx];

  const onGrade = useCallback(
    (grade) => {
      if (!current) return;
      const prev = progress[current.id] || freshState();
      const next = review(prev, grade);
      setProgress((p) => ({ ...p, [current.id]: next }));
      saveProgress(current.id, next);
      if (grade === 0) setQueue((q) => [...q, current]);
      setSessionDone((n) => n + 1);
      setRevealed(false);
      setIdx((i) => i + 1);
    },
    [current, progress, setProgress]
  );

  useEffect(() => {
    const onKey = (e) => {
      if (!current) return;
      if (e.code === "Space") {
        e.preventDefault();
        if (!revealed) setRevealed(true);
      } else if (e.key.toLowerCase() === "p") {
        speakGerman(current.word.replace(/,.*$/, "")); // speak headword
      } else if (revealed && ["1", "2", "3", "4"].includes(e.key)) {
        onGrade(Number(e.key) - 1);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [current, revealed, onGrade]);

  const stats = useMemo(() => {
    const learned = levelWords.filter((w) => {
      const st = progress[w.id];
      return st && st.reps > 0;
    }).length;
    return { total: levelWords.length, learned };
  }, [levelWords, progress]);

  return (
    <>
      <LevelStrip levels={LEVELS} level={level} setLevel={setLevel} allWords={allWords} progress={progress} />

      {!current && (
        <Done
          level={level}
          sessionDone={sessionDone}
          stats={stats}
          onMore={() => {
            setQueue(buildQueue(progress));
            setIdx(0);
            setRevealed(false);
            setSessionDone(0);
          }}
        />
      )}

      {current && (
        <>
          <div className="queue-meta">
            <span>
              Card <b>{idx + 1}</b> of <b>{queue.length}</b>
            </span>
            <span>
              {level} · {progress[current.id]?.reps ? "review" : "new"}
            </span>
          </div>

          <div className="card">
            <span className="card-tag">{current.level}</span>
            <div className="word-row">
              <div className="word">{current.word}</div>
              {canSpeak && (
                <button
                  className="speak"
                  title="Pronounce (P)"
                  onClick={() => speakGerman(current.word.replace(/,.*$/, ""))}
                >
                  🔊
                </button>
              )}
            </div>

            <div className="examples">
              {current.examples.length === 0 && (
                <div className="example">
                  <div className="en" style={{ filter: "none", opacity: 1 }}>
                    (no example sentence)
                  </div>
                </div>
              )}
              {current.examples.map((ex, i) => (
                <div key={i} className={`example ${revealed ? "" : "hidden"}`}>
                  <div className="de-row">
                    <div className="de">{ex.de}</div>
                    {canSpeak && (
                      <button className="speak sm" title="Pronounce sentence" onClick={() => speakGerman(ex.de)}>
                        🔊
                      </button>
                    )}
                  </div>
                  <div className="en">{ex.en || "—"}</div>
                </div>
              ))}
            </div>

            {revealed && (
              <div className="answer-block">
                <div className="translation-label">Meaning</div>
                <div className="translation">{current.translation || "—"}</div>
              </div>
            )}

            <div className="spacer" />

            {!revealed ? (
              <>
                <button className="reveal" onClick={() => setRevealed(true)}>
                  Show meaning &amp; translations
                </button>
                <div className="hint">Read the German, recall the meaning, then reveal. (P = hear it)</div>
              </>
            ) : (
              <div className="grades">
                {GRADES.map((gr) => (
                  <button key={gr.g} className={`grade ${gr.cls}`} onClick={() => onGrade(gr.g)}>
                    <div className="g-label">{gr.label}</div>
                    <div className="g-int">{previewInterval(progress[current.id] || freshState(), gr.g)}</div>
                  </button>
                ))}
              </div>
            )}
          </div>
        </>
      )}
    </>
  );
}

export function LevelStrip({ levels, level, setLevel, allWords, progress }) {
  const stats = useMemo(() => {
    const s = {};
    for (const lv of levels) {
      const words = allWords.filter((w) => w.level === lv);
      const learned = words.filter((w) => progress[w.id]?.reps > 0).length;
      s[lv] = { total: words.length, learned };
    }
    return s;
  }, [levels, allWords, progress]);

  return (
    <div className="levels">
      {levels.map((lv) => {
        const s = stats[lv] || { total: 0, learned: 0 };
        const pct = s.total ? Math.round((s.learned / s.total) * 100) : 0;
        return (
          <button key={lv} className={`level ${level === lv ? "active" : ""}`} onClick={() => setLevel(lv)}>
            <div className="level-code">
              {lv.slice(0, 1)}
              <span className="accent">{lv.slice(1)}</span>
            </div>
            <div className="level-meta">
              {s.total ? `${s.learned}/${s.total} learned` : "—"}
            </div>
            <div className="bar">
              <span style={{ width: `${pct}%` }} />
            </div>
          </button>
        );
      })}
    </div>
  );
}

function Done({ level, sessionDone, stats, onMore }) {
  const allLearned = stats && stats.learned >= stats.total && stats.total > 0;
  return (
    <div className="done">
      <h2>{allLearned ? `${level} complete 🎉` : "Session cleared"}</h2>
      <p>
        {allLearned
          ? `You've worked through every ${level} card. Keep reviewing so they stick — due cards reappear over the coming days.`
          : `Nothing is due right now for ${level}. Come back later for reviews, or pull a fresh batch of new words.`}
      </p>
      <div className="stat-row">
        <div className="stat">
          <div className="n">{sessionDone}</div>
          <div className="l">this session</div>
        </div>
        <div className="stat">
          <div className="n">
            {stats?.learned}/{stats?.total}
          </div>
          <div className="l">{level} learned</div>
        </div>
      </div>
      <button className="ghost-btn" onClick={onMore}>
        Get next batch
      </button>
    </div>
  );
}
