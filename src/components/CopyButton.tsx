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

  const label = { idle: "Copy address", copied: "Copied", failed: "Couldn’t copy" }[status];

  return (
    <button type="button" onClick={copy} className="label min-h-10 px-3 transition-colors hover:text-ember">
      <span aria-live="polite">{label}</span>
    </button>
  );
}
