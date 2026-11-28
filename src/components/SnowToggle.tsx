"use client";

import { useSyncExternalStore } from "react";
import { isSnowOn, setSnow, subscribeSnow } from "@/lib/snow";

export default function SnowToggle() {
  const on = useSyncExternalStore(subscribeSnow, isSnowOn, () => true);

  return (
    <button
      type="button"
      onClick={() => setSnow(!on)}
      aria-pressed={on}
      aria-label="Falling snow"
      title={on ? "Stop the snow" : "Let it snow"}
      className={`fixed right-[max(0.75rem,env(safe-area-inset-right))] bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-40 flex h-10 w-10 items-center justify-center rounded-full border border-line bg-snow/95 text-base transition-colors hover:border-ink ${
        on ? "text-ink" : "text-faint opacity-70"
      }`}
    >
      <span aria-hidden="true">❄&#xFE0E;</span>
    </button>
  );
}
