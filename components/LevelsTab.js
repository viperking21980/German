"use client";

import { useState } from "react";
import { CANDO } from "../lib/cando";

const LEVELS = ["A1", "A2", "B1", "B2", "C1"];

export default function LevelsTab() {
  const [level, setLevel] = useState("A1");
  const data = CANDO[level];

  return (
    <>
      <div className="levels compact">
        {LEVELS.map((lv) => (
          <button key={lv} className={`level mini ${level === lv ? "active" : ""}`} onClick={() => setLevel(lv)}>
            <div className="level-code">
              {lv.slice(0, 1)}
              <span className="accent">{lv.slice(1)}</span>
            </div>
          </button>
        ))}
      </div>

      <div className="cando">
        <div className="cando-head">
          <h2>{level} — {data.name}</h2>
          <p>{data.blurb}</p>
        </div>

        <div className="cando-grammar">
          <div className="cando-label">Grammar you should master at {level}</div>
          <ul>
            {data.grammar.map((g, i) => (
              <li key={i}>{g}</li>
            ))}
          </ul>
        </div>

        <div className="cando-skills">
          {Object.entries(data.skills).map(([skill, items]) => (
            <div key={skill} className="cando-skill">
              <div className="cando-skill-name">{skill}</div>
              <ul>
                {items.map((it, i) => (
                  <li key={i}>{it}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="cando-note">
          Descriptors follow the Council of Europe CEFR self-assessment grid — the
          same framework the Goethe certificates are built on. Use them as a
          checklist: when you can honestly tick every line, you're at {level}.
        </div>
      </div>
    </>
  );
}
