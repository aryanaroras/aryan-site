import Snowfall from "./Snowfall";

// Pine positions along the bottom of a 1440x320 viewBox: [x, baseY, height].
const pines: [number, number, number][] = [
  [30, 322, 120], [78, 322, 84], [122, 322, 104], [175, 322, 62],
  [262, 322, 48], [330, 322, 70], [520, 322, 40], [610, 322, 54],
  [860, 322, 44], [940, 322, 66], [1080, 322, 52], [1190, 322, 76],
  [1262, 322, 108], [1318, 322, 82], [1376, 322, 132], [1424, 322, 94],
];

function pinePath(x: number, base: number, h: number) {
  const w = h * 0.42;
  const tier = (top: number, bottom: number, half: number) =>
    `M${x} ${base - h * top}L${x + half} ${base - h * bottom}L${x - half} ${base - h * bottom}Z`;
  return tier(1, 0.55, w * 0.55) + tier(0.78, 0.3, w * 0.75) + tier(0.55, 0, w);
}

export default function WinterBackground() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="sky absolute inset-0" />
      <div className="stars absolute inset-0 opacity-60" />
      <div className="grid-lines absolute inset-0" />
      <div className="aurora" />

      <svg
        viewBox="0 0 1440 320"
        preserveAspectRatio="xMidYMax slice"
        className="absolute inset-x-0 bottom-0 h-[26vh] min-h-40 w-full sm:h-[34vh]"
      >
        <path
          fill="#1b1352"
          d="M0 220 150 105 245 175 390 55 540 190 660 120 790 205 960 60 1110 180 1235 100 1440 215V320H0Z"
        />
        {/* Snow caps */}
        <path
          fill="#c4b5fd"
          opacity="0.55"
          d="M390 55 440 100 415 92 396 108 378 90 350 94ZM960 60 1010 100 984 94 966 112 944 92 918 98ZM150 105 188 134 165 130 150 144 134 126 116 132Z"
        />
        <path
          fill="#130d3d"
          d="M0 265 180 195 330 250 500 185 700 268 880 210 1060 262 1260 190 1440 255V320H0Z"
        />
        <path
          fill="#241a63"
          d="M0 292C200 262 380 306 600 290S1000 262 1180 288s200 8 260 0V320H0Z"
        />
        <path fill="#060220" d={pines.map(([x, y, h]) => pinePath(x, y, h)).join("")} />
      </svg>

      <Snowfall />
    </div>
  );
}
