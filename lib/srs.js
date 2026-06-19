// SM-2 spaced repetition algorithm (the algorithm Anki is based on).
//
// A "review state" for a card looks like:
//   { reps, interval, ease, due }  (due = ISO date string)
//
// grade is 0..3 from the four buttons:
//   0 = Again   (forgot)
//   1 = Hard
//   2 = Good
//   3 = Easy
//
// We map those to SM-2 quality scores 0..5.

const MS_PER_DAY = 24 * 60 * 60 * 1000;

export function freshState() {
  return { reps: 0, interval: 0, ease: 2.5, due: new Date().toISOString() };
}

export function review(state, grade) {
  let { reps, interval, ease } = state;

  // map 4 buttons -> SM-2 quality
  const quality = [2, 3, 4, 5][grade];

  if (grade === 0) {
    // failed: reset reps, short relearn step
    reps = 0;
    interval = 0; // due again today (treated as ~10 min in Anki; we keep same-session)
  } else {
    reps += 1;
    if (reps === 1) {
      interval = grade === 1 ? 1 : grade === 3 ? 4 : 1;
    } else if (reps === 2) {
      interval = grade === 1 ? 3 : 6;
    } else {
      interval = Math.round(interval * ease);
    }
    if (grade === 1) interval = Math.max(1, Math.round(interval * 0.7)); // Hard penalty
    if (grade === 3) interval = Math.round(interval * 1.3); // Easy bonus
  }

  // ease update (SM-2 formula)
  ease = ease + (0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02));
  if (ease < 1.3) ease = 1.3;

  const dueMs =
    interval === 0
      ? Date.now() // same session
      : Date.now() + interval * MS_PER_DAY;

  return {
    reps,
    interval,
    ease: Math.round(ease * 100) / 100,
    due: new Date(dueMs).toISOString(),
  };
}

export function isDue(state, now = Date.now()) {
  if (!state) return true;
  return new Date(state.due).getTime() <= now;
}

// human-readable next interval preview for the buttons
export function previewInterval(state, grade) {
  const next = review(state, grade);
  if (next.interval === 0) return "now";
  if (next.interval === 1) return "1 d";
  if (next.interval < 30) return `${next.interval} d`;
  const months = Math.round(next.interval / 30);
  if (months < 12) return `${months} mo`;
  return `${(next.interval / 365).toFixed(1)} y`;
}
