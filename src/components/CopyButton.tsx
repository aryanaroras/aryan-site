"use client";

import { useEffect, useState } from "react";

export default function CopyButton({ value }: { value: string }) {
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");

  useEffect(() => {
    if (status === "idle") return;
    const timer = setTimeout(() => setStatus("idle"), 2000);
    return () => clearTimeout(timer);
  }, [status]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
  }

  const label = { idle: "copy", copied: "copied ✓", failed: "copy failed" }[status];

  return (
    <button type="button" onClick={copy} className="btn btn-ghost min-w-28" aria-label={`Copy ${value}`}>
      <span aria-live="polite">{label}</span>
    </button>
  );
}
