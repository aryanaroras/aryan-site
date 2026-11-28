import { useId } from "react";

// Slender winter pines: [x, baseY, height] within the 1440x420 canvas.
const pines: [number, number, number][] = [
  [838, 372, 74], [870, 378, 128], [906, 374, 96], [934, 382, 52],
  [534, 384, 58], [560, 388, 36],
];

function pinePath(x: number, base: number, h: number) {
  const w = h * 0.2;
  const tier = (top: number, bottom: number, half: number) =>
    `M${x} ${base - h * top}L${x + half} ${base - h * bottom}L${x - half} ${base - h * bottom}Z`;
  return (
    tier(1, 0.62, w * 0.55) +
    tier(0.8, 0.36, w * 0.8) +
    tier(0.58, 0.12, w) +
    `M${x - 1} ${base - h * 0.14}h2V${base}h-2Z`
  );
}

// Layered ridges fading into mist, ending in the page colour so the painting
// melts into whatever follows it.
export default function Landscape({ className = "" }: { className?: string }) {
  const id = useId();
  const fill = (name: string) => `url(#${id}${name})`;
  const gradient = (name: string, top: string, bottom: string) => (
    <linearGradient id={`${id}${name}`} x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor={top} />
      <stop offset="1" stopColor={bottom} />
    </linearGradient>
  );

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1440 420"
      preserveAspectRatio="xMidYMax slice"
      className={`pointer-events-none block w-full ${className}`}
    >
      <defs>
        {gradient("far", "#cbd7e2", "#f5f3ee")}
        {gradient("mid", "#a9bccd", "#eef0ef")}
        {gradient("near", "#7e97ad", "#e6ebee")}
      </defs>
      <path
        fill={fill("far")}
        d="M0 232C120 210 205 128 300 112s150 74 250 92 190-130 306-150 170 108 264 122 200-62 320-34V420H0Z"
      />
      <path
        fill={fill("mid")}
        d="M0 300c96-8 176-92 280-98s164 70 276 78 176-52 268-62 196 82 306 66 192-106 310-92V420H0Z"
      />
      <path
        fill={fill("near")}
        d="M0 342c150-44 246-6 372 8s232-40 370-30 222 56 350 44 214-66 348-48V420H0Z"
      />
      <path fill="#33495f" d={pines.map(([x, y, h]) => pinePath(x, y, h)).join("")} />
      <path
        fill="#f5f3ee"
        d="M0 384c180-30 330 8 520 4s300-34 470-16 300 16 450-14V420H0Z"
      />
    </svg>
  );
}
