// Small abstract winter studies that give each project its own picture.
const studies = [
  {
    sky: "#e9e1da",
    sun: { x: 292, y: 70, r: 34, color: "#d98f6c" },
    ridges: [
      ["#b9c7d3", "M0 150C60 130 110 82 170 90s90 62 140 58 60-34 90-30V220H0Z"],
      ["#6f8aa3", "M0 188c70-10 110-52 180-42s130 44 220 16V220H0Z"],
    ],
  },
  {
    sky: "#22344c",
    sun: { x: 96, y: 62, r: 22, color: "#f1eee6" },
    ridges: [
      ["#3d5874", "M0 130c70 0 110 46 180 34s120-86 220-62V220H0Z"],
      ["#cfdbe5", "M0 184c90-34 150 14 240 6s100-34 160-24V220H0Z"],
    ],
  },
  {
    sky: "#d6e0e6",
    sun: { x: 210, y: 96, r: 46, color: "#f7f5ef" },
    ridges: [
      ["#a3b8c8", "M0 128l80-42 62 40 76-18 72 50 110-46V220H0Z"],
      ["#47627b", "M0 192c110-22 170-2 250-18s100-8 150 8V220H0Z"],
    ],
  },
  {
    sky: "#e8d9d4",
    sun: { x: 140, y: 124, r: 40, color: "#b8674a" },
    ridges: [
      ["#9aa5bb", "M0 134c50 16 120 20 180-4s130-68 220-34V220H0Z"],
      ["#394a66", "M0 170c60-8 120 26 200 22s140-40 200-26V220H0Z"],
    ],
  },
];

export default function Plate({ index }: { index: number }) {
  const study = studies[index % studies.length];

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 400 220"
      preserveAspectRatio="xMidYMid slice"
      className="block aspect-[20/11] w-full transition-transform duration-700 ease-out group-hover:scale-[1.04]"
    >
      <rect width="400" height="220" fill={study.sky} />
      <circle cx={study.sun.x} cy={study.sun.y} r={study.sun.r} fill={study.sun.color} />
      {study.ridges.map(([color, path]) => (
        <path key={color} fill={color} d={path} />
      ))}
      <path fill="#f5f3ee" d="M0 206c120-16 220 10 400-8V220H0Z" />
    </svg>
  );
}
