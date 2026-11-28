"use client";

import { useEffect, useRef } from "react";

// The static export bakes in the build year; refresh it in the browser so the
// footer doesn't go stale between deploys.
export default function CurrentYear() {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (ref.current) ref.current.textContent = String(new Date().getFullYear());
  }, []);

  return (
    <span ref={ref} suppressHydrationWarning>
      {new Date().getFullYear()}
    </span>
  );
}
