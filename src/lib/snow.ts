// Tiny shared store for the "snow on/off" preference. Falls back to the OS
// reduced-motion setting until the visitor picks a side.

const KEY = "snow";
const EVENT = "snow-change";
const REDUCED = "(prefers-reduced-motion: reduce)";

// Used when storage is blocked (private windows, strict privacy settings).
let memory: string | null = null;

export function isSnowOn() {
  let saved = memory;
  try {
    saved = window.localStorage.getItem(KEY) ?? memory;
  } catch {}
  if (saved === "on") return true;
  if (saved === "off") return false;
  return !window.matchMedia(REDUCED).matches;
}

export function setSnow(on: boolean) {
  memory = on ? "on" : "off";
  try {
    window.localStorage.setItem(KEY, memory);
  } catch {}
  window.dispatchEvent(new Event(EVENT));
}

export function subscribeSnow(onChange: () => void) {
  const media = window.matchMedia(REDUCED);
  window.addEventListener(EVENT, onChange);
  window.addEventListener("storage", onChange);
  media.addEventListener("change", onChange);
  return () => {
    window.removeEventListener(EVENT, onChange);
    window.removeEventListener("storage", onChange);
    media.removeEventListener("change", onChange);
  };
}
