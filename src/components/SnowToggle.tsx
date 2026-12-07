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
      className="fixed right-[max(0.75rem,env(safe-area-inset-right))] bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-40 flex h-10 min-w-10 items-center justify-center rounded-full border border-edge bg-night-soft/95 font-mono text-[11px] text-mute transition-colors hover:border-glow-cyan hover:text-ink"
    >
      <span aria-hidden="true" className={on ? "text-glow-cyan" : "text-faint"}>
        ❄
      </span>
    </button>
  );
}
