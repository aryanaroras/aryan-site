"use client";

import { useEffect, useRef } from "react";

const COLOURS = ["#7dd3fc", "#8fb4fb", "#9d85f9", "#a855f7"];
const MAX_DOTS = 1400;

// A slowly turning field of dots behind the page, drawn on a plain 2D canvas.
export default function MovingDots() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const dots = Array.from({ length: MAX_DOTS }, () => ({
      x: Math.random() * 2 - 1,
      y: Math.random() * 2 - 1,
      z: Math.random() * 2 - 1,
      colour: COLOURS[Math.floor(Math.random() * COLOURS.length)],
    }));
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    let width = 0;
    let height = 0;
    let frame = 0;

    function draw(time: number) {
      ctx!.clearRect(0, 0, width, height);
      const angle = time * 0.00005;
      const cos = Math.cos(angle);
      const sin = Math.sin(angle);
      const reach = Math.max(width, height) * 0.75;
      const count = Math.min(MAX_DOTS, Math.round((width * height) / 650));

      for (let i = 0; i < count; i++) {
        const dot = dots[i];
        const x = dot.x * cos - dot.z * sin;
        const z = dot.x * sin + dot.z * cos;
        const scale = 1 / (1.7 - z * 0.7);
        ctx!.globalAlpha = Math.min(0.9, scale * 0.75);
        ctx!.fillStyle = dot.colour;
        ctx!.fillRect(width / 2 + x * reach * scale, height / 2 + dot.y * reach * scale, scale * 2.2, scale * 2.2);
      }
    }

    function loop(time: number) {
      draw(time);
      frame = requestAnimationFrame(loop);
    }

    function start() {
      cancelAnimationFrame(frame);
      draw(performance.now());
      if (!still.matches) frame = requestAnimationFrame(loop);
    }

    function resize() {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas!.clientWidth;
      height = canvas!.clientHeight;
      canvas!.width = width * ratio;
      canvas!.height = height * ratio;
      ctx!.setTransform(ratio, 0, 0, ratio, 0, 0);
      start();
    }

    resize();
    window.addEventListener("resize", resize);
    still.addEventListener("change", start);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      still.removeEventListener("change", start);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 h-full w-full" />;
}
