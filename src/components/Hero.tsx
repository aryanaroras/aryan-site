import Landscape from "./Landscape";
import { profile } from "@/lib/data";

const delay = (seconds: number) => ({ animationDelay: `${seconds}s` });

export default function Hero() {
  const [first, ...rest] = profile.name.split(" ");

  return (
    <section id="top" className="relative flex min-h-svh flex-col pt-20">
      {/* Low winter sun */}
      <div
        aria-hidden="true"
        className="absolute top-[14svh] right-[8vw] -z-20 aspect-square w-[min(34vw,18rem)] rounded-full bg-gradient-to-b from-[#e6a984] to-[#f1dccd] opacity-80"
      />
      <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center px-6">
        <p className="rise label mb-6">Operator identified</p>

        <h1 style={delay(0.12)} className="rise text-[clamp(4.5rem,min(17vw,17svh),12rem)] leading-[0.86] font-light">
          <span className="block">{first}</span>
          <span className="block pl-[0.6em] italic">{rest.join(" ")}</span>
        </h1>

        <p style={delay(0.3)} className="rise mt-6 max-w-xl font-serif text-2xl leading-snug text-slate sm:text-3xl">
          {profile.taglineLines.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </p>

        <div style={delay(0.45)} className="rise mt-7 flex flex-wrap items-center gap-x-8 gap-y-3">
          <a href="#projects" className="btn">
            View Operations
          </a>
          <a href={profile.instagram} target="_blank" rel="noopener noreferrer" className="link text-sm">
            {profile.handle}
          </a>
        </div>
      </div>

      <Landscape className="relative -z-20 -mt-6 -mb-2 h-[18svh] min-h-28 shrink-0" />

      <div style={delay(0.6)} className="rise mx-auto w-full max-w-6xl px-6 pb-6">
        <ul className="flex flex-wrap gap-x-5 gap-y-2 font-serif text-lg text-ink italic">
          {profile.tags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>
        <dl className="mt-5 flex flex-wrap gap-x-8 gap-y-2 border-t border-line pt-4">
          {profile.statusBar.map((item) => (
            <div key={item.label} className="flex items-baseline gap-2">
              <dt className="label">{item.label}</dt>
              <dd className="text-sm text-ink">{item.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
