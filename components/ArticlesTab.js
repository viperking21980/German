"use client";

import { useEffect, useMemo, useState, useCallback } from "react";
import { NOUNS } from "../lib/verbs";
import { speakGerman, speechSupported } from "../lib/speech";
import { LevelStripSimple } from "./VerbsTab";

const LEVELS = ["A1", "A2", "B1", "B2", "C1"];
const ARTICLES = [
  { a: "der", cls: "der" },
  { a: "die", cls: "die" },
  { a: "das", cls: "das" },
];

export default function ArticlesTab({ level, setLevel }) {
  const nouns = useMemo(() => NOUNS[level] || [], [level]);
  const [order, setOrder] = useState([]);
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState(null);
  const [score, setScore] = useState({ right: 0, seen: 0 });
  const canSpeak = speechSupported();

  const reshuffle = useCallback(() => {
    const a = [...nouns.keys()];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    setOrder(a);
    setIdx(0);
    setPicked(null);
    setScore({ right: 0, seen: 0 });
  }, [nouns]);

  useEffect(() => {
    reshuffle();
  }, [reshuffle, level]);

  const noun = nouns[order[idx]];

  function choose(a) {
    if (picked) return;
    setPicked(a);
    const correct = a === noun.art;
    setScore((s) => ({ right: s.right + (correct ? 1 : 0), seen: s.seen + 1 }));
    if (canSpeak) speakGerman(`${noun.art} ${noun.noun}`);
  }

  function next() {
    setPicked(null);
    setIdx((i) => (i + 1) % nouns.length);
  }

  return (
    <>
      <LevelStripSimple levels={LEVELS} level={level} setLevel={setLevel} />

      {!noun && <div className="done"><p>No nouns for this level yet.</p></div>}

      {noun && (
        <>
          <div className="queue-meta">
            <span>Noun <b>{idx + 1}</b> of <b>{nouns.length}</b></span>
            <span>{score.right}/{score.seen} correct</span>
          </div>

          <div className="card">
            <span className="card-tag">{level} · Artikel</span>
            <div className="word-row">
              <div className="word">
                {picked && <span className={`art-prefix ${ARTICLES.find((x) => x.a === noun.art).cls}`}>{noun.art} </span>}
                {noun.noun}
              </div>
            </div>
            <div className="verb-en">{noun.en}</div>

            <div className="spacer" />

            <div className="article-choices">
              {ARTICLES.map((x) => {
                let state = "";
                if (picked) {
                  if (x.a === noun.art) state = "correct";
                  else if (x.a === picked) state = "wrong";
                }
                return (
                  <button key={x.a} className={`art-btn ${x.cls} ${state}`} onClick={() => choose(x.a)} disabled={!!picked}>
                    {x.a}
                  </button>
                );
              })}
            </div>

            {picked && (
              <button className="reveal" style={{ marginTop: 18 }} onClick={next}>
                Next noun
              </button>
            )}
            <div className="hint">
              {picked
                ? picked === noun.art
                  ? "Correct!"
                  : `It's “${noun.art}”.`
                : "Pick the article."}{" "}
              · <button className="linkish" onClick={reshuffle}>shuffle</button>
            </div>
          </div>
        </>
      )}
    </>
  );
}
