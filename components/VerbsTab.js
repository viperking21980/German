"use client";

import { useEffect, useMemo, useState, useCallback } from "react";
import { VERBS } from "../lib/verbs";
import { speakGerman, speechSupported } from "../lib/speech";

const LEVELS = ["A1", "A2", "B1", "B2", "C1"];
const TENSES = [
  { key: "praesens", label: "Präsens", hint: "er/sie/es form" },
  { key: "praeteritum", label: "Präteritum", hint: "er/sie/es form" },
  { key: "perfekt", label: "Perfekt", hint: "with aux + participle" },
];

export default function VerbsTab({ level, setLevel }) {
  const [tense, setTense] = useState("perfekt");
  const verbs = useMemo(() => VERBS[level] || [], [level]);
  const [order, setOrder] = useState([]);
  const [idx, setIdx] = useState(0);
  const [show, setShow] = useState(false);
  const [score, setScore] = useState({ seen: 0 });
  const canSpeak = speechSupported();

  const reshuffle = useCallback(() => {
    const a = [...verbs.keys()];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    setOrder(a);
    setIdx(0);
    setShow(false);
    setScore({ seen: 0 });
  }, [verbs]);

  useEffect(() => {
    reshuffle();
  }, [reshuffle, level, tense]);

  const verb = verbs[order[idx]];
  const answer = verb ? verb[tense] : "";

  function next() {
    setShow(false);
    setScore((s) => ({ seen: s.seen + 1 }));
    setIdx((i) => (i + 1) % verbs.length);
  }

  return (
    <>
      <LevelStripSimple levels={LEVELS} level={level} setLevel={setLevel} />

      <div className="seg">
        {TENSES.map((t) => (
          <button key={t.key} className={`seg-btn ${tense === t.key ? "active" : ""}`} onClick={() => setTense(t.key)}>
            {t.label}
          </button>
        ))}
      </div>

      {!verb && <div className="done"><p>No verbs for this level yet.</p></div>}

      {verb && (
        <>
          <div className="queue-meta">
            <span>Verb <b>{idx + 1}</b> of <b>{verbs.length}</b></span>
            <span>{TENSES.find((t) => t.key === tense).hint}</span>
          </div>

          <div className="card">
            <span className="card-tag">{level} · {TENSES.find((t) => t.key === tense).label}</span>
            <div className="word-row">
              <div className="word">{verb.inf}</div>
              {canSpeak && (
                <button className="speak" title="Pronounce" onClick={() => speakGerman(verb.inf)}>🔊</button>
              )}
            </div>
            <div className="verb-en">{verb.en}{verb.irregular && <span className="irr">irregular</span>}</div>

            <div className="answer-block" style={{ marginTop: 28 }}>
              <div className="translation-label">{TENSES.find((t) => t.key === tense).label}</div>
              {show ? (
                <div className="de-row">
                  <div className="translation">{answer}</div>
                  {canSpeak && (
                    <button className="speak sm" onClick={() => speakGerman(answer.replace(/^(ist|hat)\s/, ""))}>🔊</button>
                  )}
                </div>
              ) : (
                <div className="translation muted">· · ·</div>
              )}
            </div>

            <div className="spacer" />

            {!show ? (
              <button className="reveal" onClick={() => setShow(true)}>Show the form</button>
            ) : (
              <div className="grades two">
                <button className="grade again" onClick={next}>
                  <div className="g-label">Got it wrong</div>
                </button>
                <button className="grade good" onClick={next}>
                  <div className="g-label">I knew it</div>
                </button>
              </div>
            )}
            <div className="hint">{score.seen} practised this round · <button className="linkish" onClick={reshuffle}>shuffle</button></div>
          </div>
        </>
      )}
    </>
  );
}

export function LevelStripSimple({ levels, level, setLevel }) {
  return (
    <div className="levels compact">
      {levels.map((lv) => (
        <button key={lv} className={`level mini ${level === lv ? "active" : ""}`} onClick={() => setLevel(lv)}>
          <div className="level-code">
            {lv.slice(0, 1)}
            <span className="accent">{lv.slice(1)}</span>
          </div>
        </button>
      ))}
    </div>
  );
}
