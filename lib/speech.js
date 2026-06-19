// Free German text-to-speech using the browser's built-in Web Speech API.
// No external service, no key. Picks a German voice if one is installed.

let cachedVoice = null;

function pickGermanVoice() {
  if (typeof window === "undefined" || !window.speechSynthesis) return null;
  if (cachedVoice) return cachedVoice;
  const voices = window.speechSynthesis.getVoices();
  // prefer a de-DE voice, then any de-*
  cachedVoice =
    voices.find((v) => v.lang === "de-DE") ||
    voices.find((v) => v.lang && v.lang.startsWith("de")) ||
    null;
  return cachedVoice;
}

export function speakGerman(text) {
  if (typeof window === "undefined" || !window.speechSynthesis || !text) return;
  window.speechSynthesis.cancel(); // stop anything in progress
  const u = new SpeechSynthesisUtterance(text);
  u.lang = "de-DE";
  const v = pickGermanVoice();
  if (v) u.voice = v;
  u.rate = 0.95;
  window.speechSynthesis.speak(u);
}

export function speechSupported() {
  return typeof window !== "undefined" && !!window.speechSynthesis;
}

// voices can load asynchronously; warm the cache when they arrive
if (typeof window !== "undefined" && window.speechSynthesis) {
  window.speechSynthesis.onvoiceschanged = () => {
    cachedVoice = null;
    pickGermanVoice();
  };
}
