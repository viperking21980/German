"use client";

import { useEffect, useRef, useState } from "react";
import {
  loadProgress,
  resetProgress,
  hasSupabase,
  buildBackup,
  downloadBackup,
  importBackup,
} from "../lib/storage";
import VocabTab from "../components/VocabTab";
import VerbsTab from "../components/VerbsTab";
import ArticlesTab from "../components/ArticlesTab";
import GrammarTab from "../components/GrammarTab";
import LevelsTab from "../components/LevelsTab";

const TABS = [
  { id: "vocab", label: "Words" },
  { id: "verbs", label: "Verbs" },
  { id: "articles", label: "Articles" },
  { id: "grammar", label: "Grammar" },
  { id: "levels", label: "Levels" },
];

export default function Home() {
  const [allWords, setAllWords] = useState([]);
  const [progress, setProgress] = useState({});
  const [loaded, setLoaded] = useState(false);
  const [tab, setTab] = useState("vocab");

  // shared level state, so switching tabs keeps your level where sensible
  const [vocabLevel, setVocabLevel] = useState("A1");
  const [verbLevel, setVerbLevel] = useState("A1");
  const [artLevel, setArtLevel] = useState("A1");
  const [gramLevel, setGramLevel] = useState("A1");

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const [w, p] = await Promise.all([
        fetch("/words.json").then((r) => r.json()),
        loadProgress(),
      ]);
      if (cancelled) return;
      setAllWords(w);
      setProgress(p);
      setLoaded(true);
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  async function handleReset() {
    if (!confirm("Reset ALL vocabulary progress? This cannot be undone.")) return;
    await resetProgress();
    setProgress({});
  }

  const fileRef = useRef(null);
  const [busy, setBusy] = useState("");

  async function handleExport(full) {
    setBusy("export");
    try {
      const backup = await buildBackup(full ? allWords : null);
      downloadBackup(backup);
    } catch (e) {
      alert("Export failed: " + e.message);
    }
    setBusy("");
  }

  function handleImportClick() {
    fileRef.current?.click();
  }

  async function handleImportFile(e) {
    const file = e.target.files?.[0];
    e.target.value = ""; // allow re-importing same file later
    if (!file) return;
    setBusy("import");
    try {
      const text = await file.text();
      const backup = JSON.parse(text);
      const count = Object.keys(backup.progress || {}).length;
      if (
        !confirm(
          `Restore ${count} cards of progress from this backup?\n` +
            "This will overwrite matching cards" +
            (hasSupabase ? " in the cloud and on this device." : " on this device.")
        )
      ) {
        setBusy("");
        return;
      }
      const restored = await importBackup(backup);
      setProgress(restored);
      alert(`Restored ${Object.keys(restored).length} cards. ✓`);
    } catch (err) {
      alert("Import failed: " + err.message);
    }
    setBusy("");
  }

  return (
    <div className="wrap">
      <div className="topbar">
        <div className="brand">
          <span>
            Wort<span className="accent">karten</span>
          </span>
          <span className="de">Deutsch · A1–C1</span>
        </div>
        <div className={`sync-dot ${hasSupabase ? "" : "local"}`}>
          <i />
          {hasSupabase ? "Cloud sync" : "Saved on this device"}
        </div>
      </div>

      <nav className="tabs">
        {TABS.map((t) => (
          <button key={t.id} className={`tab ${tab === t.id ? "active" : ""}`} onClick={() => setTab(t.id)}>
            {t.label}
          </button>
        ))}
      </nav>

      <div className="stage">
        {!loaded && tab === "vocab" && (
          <div className="done"><p>Loading your deck…</p></div>
        )}

        {tab === "vocab" && loaded && (
          <VocabTab
            allWords={allWords}
            progress={progress}
            setProgress={setProgress}
            level={vocabLevel}
            setLevel={setVocabLevel}
          />
        )}
        {tab === "verbs" && <VerbsTab level={verbLevel} setLevel={setVerbLevel} />}
        {tab === "articles" && <ArticlesTab level={artLevel} setLevel={setArtLevel} />}
        {tab === "grammar" && <GrammarTab level={gramLevel} setLevel={setGramLevel} />}
        {tab === "levels" && <LevelsTab />}
      </div>

      <div className="backup-bar">
        <span className="backup-label">Backup</span>
        <button className="backup-btn" disabled={busy} onClick={() => handleExport(false)}>
          {busy === "export" ? "…" : "Export progress"}
        </button>
        <button className="backup-btn" disabled={busy} onClick={() => handleExport(true)}>
          Full export
        </button>
        <button className="backup-btn" disabled={busy} onClick={handleImportClick}>
          {busy === "import" ? "Restoring…" : "Import / Restore"}
        </button>
        <input
          ref={fileRef}
          type="file"
          accept="application/json,.json"
          style={{ display: "none" }}
          onChange={handleImportFile}
        />
      </div>

      <div className="footer-note">
        Words &amp; sentences from the official Goethe-Institut Wortlisten (A1–B1).
        Grammar, verbs and Can-Do checklists follow the Goethe/CEFR standard.
        <br />
        Space = reveal · 1–4 = grade · P = pronounce ·{" "}
        <button onClick={handleReset} style={{ color: "var(--red)", textDecoration: "underline", fontSize: 11 }}>
          reset vocab progress
        </button>
      </div>
    </div>
  );
}
