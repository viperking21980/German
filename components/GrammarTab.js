"use client";

import { useState } from "react";
import { GRAMMAR } from "../lib/grammar";
import { speakGerman, speechSupported } from "../lib/speech";
import { LevelStripSimple } from "./VerbsTab";

const LEVELS = ["A1", "A2", "B1", "B2", "C1"];

export default function GrammarTab({ level, setLevel }) {
  const topics = GRAMMAR[level] || [];
  const [openId, setOpenId] = useState(null);
  const canSpeak = speechSupported();

  return (
    <>
      <LevelStripSimple levels={LEVELS} level={level} setLevel={setLevel} />

      <div className="topic-intro">
        <b>{level} grammar.</b> {topics.length} core topics for this level, in the
        order they're usually taught. Tap one to expand.
      </div>

      <div className="topic-list">
        {topics.map((t) => {
          const open = openId === t.id;
          return (
            <div key={t.id} className={`topic ${open ? "open" : ""}`}>
              <button className="topic-head" onClick={() => setOpenId(open ? null : t.id)}>
                <div>
                  <div className="topic-title">{t.title}</div>
                  <div className="topic-sum">{t.summary}</div>
                </div>
                <span className="chev">{open ? "–" : "+"}</span>
              </button>

              {open && (
                <div className="topic-body">
                  {t.sections.map((s, i) => (
                    <div key={i} className="gsection">
                      <div className="gsection-head">{s.heading}</div>
                      <p className="gsection-body">{s.body}</p>
                      <div className="gexamples">
                        {s.examples.map((ex, j) => (
                          <div key={j} className="gexample">
                            <div className="de-row">
                              <span className="gde">{ex.de}</span>
                              {canSpeak && (
                                <button className="speak sm" onClick={() => speakGerman(ex.de)}>🔊</button>
                              )}
                            </div>
                            <span className="gen">{ex.en}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </>
  );
}
