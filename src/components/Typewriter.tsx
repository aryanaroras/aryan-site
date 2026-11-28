"use client";

import { useEffect, useState } from "react";

const SPEED = 45;
const LINE_DELAY = 400;
const START_DELAY = 300;

export default function Typewriter({ lines }: { lines: string[] }) {
  const total = lines.reduce((sum, line) => sum + line.length, 0);
  const [typed, setTyped] = useState(0);

  useEffect(() => {
    if (typed >= total) return;

    const instant = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // Pause a beat before the first character and between lines.
    let boundary = 0;
    const atLineEnd = lines.some((line) => (boundary += line.length) === typed);
    const wait = instant ? 0 : typed === 0 ? START_DELAY : atLineEnd ? LINE_DELAY : SPEED;

    const timer = setTimeout(() => setTyped(instant ? total : typed + 1), wait);
    return () => clearTimeout(timer);
  }, [typed, total, lines]);

  const offsets = lines.map((_, i) => lines.slice(0, i).reduce((sum, line) => sum + line.length, 0));
  const found = lines.findIndex((line, i) => typed < offsets[i] + line.length);
  const activeLine = found === -1 ? lines.length - 1 : found;

  return (
    <>
      <span className="sr-only">{lines.join(" ")}</span>
      <span aria-hidden="true">
        {lines.map((line, i) => {
          const count = Math.max(0, Math.min(line.length, typed - offsets[i]));
          return (
            // The untyped remainder stays in the layout (invisible) so nothing
            // below jumps while text appears or wraps.
            <span key={line} className="block">
              {line.slice(0, count)}
              <span className="relative">
                {i === activeLine && <span className="cursor absolute top-[0.1em] left-0 !ml-0" />}
                <span className="invisible">{line.slice(count)}</span>
              </span>
            </span>
          );
        })}
      </span>
    </>
  );
}
