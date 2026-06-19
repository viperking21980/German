import { createClient } from "@supabase/supabase-js";

// ---------------------------------------------------------------------------
// Storage layer.
//
// If Supabase env vars are present, progress syncs to the cloud (per device id).
// If not, everything still works using localStorage so you can run locally
// without any setup.
// ---------------------------------------------------------------------------

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const anon = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

export const hasSupabase = Boolean(url && anon);
export const supabase = hasSupabase ? createClient(url, anon) : null;

const LS_KEY = "gc_progress_v1";
const DEVICE_KEY = "gc_device_id";

// A stable per-browser id so the same person syncs across reloads.
// (Simple approach: no auth. Good enough for personal use.)
export function getDeviceId() {
  if (typeof window === "undefined") return "server";
  let id = localStorage.getItem(DEVICE_KEY);
  if (!id) {
    id = crypto.randomUUID();
    localStorage.setItem(DEVICE_KEY, id);
  }
  return id;
}

function readLocal() {
  if (typeof window === "undefined") return {};
  try {
    return JSON.parse(localStorage.getItem(LS_KEY) || "{}");
  } catch {
    return {};
  }
}

function writeLocal(obj) {
  if (typeof window === "undefined") return;
  localStorage.setItem(LS_KEY, JSON.stringify(obj));
}

// Load all progress for this device. Returns { [cardId]: state }.
export async function loadProgress() {
  if (!hasSupabase) return readLocal();
  const device = getDeviceId();
  const { data, error } = await supabase
    .from("progress")
    .select("card_id, state")
    .eq("device_id", device);
  if (error) {
    console.warn("Supabase load failed, using local:", error.message);
    return readLocal();
  }
  const map = {};
  for (const row of data) map[row.card_id] = row.state;
  return map;
}

// Persist one card's state.
export async function saveProgress(cardId, state) {
  // always mirror to local for resilience
  const local = readLocal();
  local[cardId] = state;
  writeLocal(local);

  if (!hasSupabase) return;
  const device = getDeviceId();
  const { error } = await supabase
    .from("progress")
    .upsert(
      { device_id: device, card_id: cardId, state, updated_at: new Date().toISOString() },
      { onConflict: "device_id,card_id" }
    );
  if (error) console.warn("Supabase save failed (kept locally):", error.message);
}

export async function resetProgress() {
  writeLocal({});
  if (!hasSupabase) return;
  const device = getDeviceId();
  await supabase.from("progress").delete().eq("device_id", device);
}

// ---------------------------------------------------------------------------
// Backup: export & import.
// ---------------------------------------------------------------------------

// Build a backup object. `words` is optional; pass the full deck to make a
// fully self-contained ("full") backup, or omit it for a light progress-only one.
export async function buildBackup(words = null) {
  const progress = await loadProgress();
  return {
    format: "wortkarten-backup",
    version: 1,
    type: words ? "full" : "progress",
    exportedAt: new Date().toISOString(),
    deviceId: getDeviceId(),
    cardCount: Object.keys(progress).length,
    progress,
    ...(words ? { words } : {}),
  };
}

// Trigger a file download in the browser.
export function downloadBackup(backup) {
  const stamp = new Date().toISOString().slice(0, 10);
  const name = `wortkarten-backup-${backup.type}-${stamp}.json`;
  const blob = new Blob([JSON.stringify(backup, null, 2)], {
    type: "application/json",
  });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = name;
  a.click();
  URL.revokeObjectURL(a.href);
}

// Restore from a parsed backup object. Writes locally AND to Supabase (if on).
// Returns the restored progress map so the UI can update immediately.
export async function importBackup(backup) {
  if (!backup || backup.format !== "wortkarten-backup" || !backup.progress) {
    throw new Error("This file isn't a valid Wortkarten backup.");
  }
  const progress = backup.progress;

  // write local mirror
  writeLocal(progress);

  // push everything to Supabase in one batch
  if (hasSupabase) {
    const device = getDeviceId();
    const now = new Date().toISOString();
    const rows = Object.entries(progress).map(([card_id, state]) => ({
      device_id: device,
      card_id,
      state,
      updated_at: now,
    }));
    if (rows.length) {
      // upsert in chunks to stay well under any payload limits
      const CHUNK = 500;
      for (let i = 0; i < rows.length; i += CHUNK) {
        const slice = rows.slice(i, i + CHUNK);
        const { error } = await supabase
          .from("progress")
          .upsert(slice, { onConflict: "device_id,card_id" });
        if (error) throw new Error("Cloud restore failed: " + error.message);
      }
    }
  }

  return progress;
}
