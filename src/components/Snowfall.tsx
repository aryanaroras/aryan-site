"use client";

import { useEffect, useRef } from "react";
import { isSnowOn, subscribeSnow } from "@/lib/snow";

type Flake = {
  x: number;
  y: number;
  radius: number;
  speed: number;
  phase: number;
  alpha: number;
};

// One flake per this many CSS pixels, clamped so the snowfall stays quiet on
// every screen size.
const AREA_PER_FLAKE = 14000;
const MIN_FLAKES = 30;
const MAX_FLAKES = 110;

function createFlake(width: number, height: number): Flake {
  const depth = Math.random(); // 0 = far, 1 = near
  return {
    x: Math.random() * width,
    y: Math.random() * height,
    radius: 0.8 + depth * depth * 2.2,
    speed: 10 + depth * 28, // px per second
    phase: Math.random() * Math.PI * 2,
    alpha: 0.35 + depth * 0.45,
  };
}

export default function Snowfall() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    let flakes: Flake[] = [];
    let width = 0;
    let height = 0;
    let frame = 0;
    let last = 0;
    let wind = 0;
    let windTarget = 0;

    const draw = () => {
      context.clearRect(0, 0, width, height);
      context.fillStyle = "#8fa6bc";
      for (const flake of flakes) {
        context.globalAlpha = flake.alpha;
        context.beginPath();
        context.arc(flake.x, flake.y, flake.radius, 0, Math.PI * 2);
        context.fill();
      }
    };

    const tick = (now: number) => {
      // Clamp the step so a stalled frame doesn't teleport every flake.
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      wind += (windTarget - wind) * Math.min(dt * 1.5, 1);

      for (const flake of flakes) {
        flake.phase += dt * 0.7;
        flake.y += flake.speed * dt;
        flake.x += (Math.sin(flake.phase) * 8 + wind * flake.radius) * dt;

        if (flake.y > height + 4) {
          flake.y = -4;
          flake.x = Math.random() * width;
        }
        if (flake.x > width + 4) flake.x = -4;
        else if (flake.x < -4) flake.x = width + 4;
      }

      draw();
      frame = requestAnimationFrame(tick);
    };

    const stop = () => {
      cancelAnimationFrame(frame);
      frame = 0;
    };

    const sync = () => {
      stop();
      if (!isSnowOn()) {
        context.clearRect(0, 0, width, height);
        return;
      }
      draw();
      if (document.hidden) return;
      last = performance.now();
      frame = requestAnimationFrame(tick);
    };

    const resize = () => {
      const nextWidth = canvas.clientWidth;
      const nextHeight = canvas.clientHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      // Mobile browsers resize the height as the URL bar slides away; only
      // rebuild the field when the width actually changes.
      const reseed = nextWidth !== width;
      width = nextWidth;
      height = nextHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      context.setTransform(dpr, 0, 0, dpr, 0, 0);

      if (reseed) {
        const count = Math.round(
          Math.min(Math.max((width * height) / AREA_PER_FLAKE, MIN_FLAKES), MAX_FLAKES),
        );
        flakes = Array.from({ length: count }, () => createFlake(width, height));
      }
      sync();
    };

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      windTarget = (event.clientX / window.innerWidth - 0.5) * 14;
    };

    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    const unsubscribe = subscribeSnow(sync);
    document.addEventListener("visibilitychange", sync);
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    return () => {
      stop();
      observer.disconnect();
      unsubscribe();
      document.removeEventListener("visibilitychange", sync);
      window.removeEventListener("pointermove", onPointerMove);
    };
  }, []);

  // Sits above the painted landscapes (-z-20) and behind all text.
  return <canvas ref={canvasRef} aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 h-full w-full" />;
}
