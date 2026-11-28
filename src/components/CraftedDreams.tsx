import Reveal from "./Reveal";
import { craftedDreams } from "@/lib/data";

export default function CraftedDreams() {
  return (
    <section id="crafted-dreams" className="relative px-4 py-20 sm:px-6 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <Reveal className="frost relative overflow-hidden rounded-2xl px-5 py-14 text-center sm:px-16 sm:py-20">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-br from-lilac/12 via-transparent to-aurora/10"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-0 left-1/2 h-px w-2/3 -translate-x-1/2 bg-gradient-to-r from-transparent via-ice/70 to-transparent"
          />

          <p className="relative mb-6 font-mono text-xs text-ice">A different canvas {"//"}</p>

          <h2 className="relative mb-6 font-crafted text-[clamp(3.25rem,13vw,6rem)] leading-none text-ink">
            {craftedDreams.name}
          </h2>

          <p className="relative mb-4 text-lg text-ink sm:text-xl">{craftedDreams.tagline}</p>
          <p className="relative mx-auto mb-10 max-w-xl text-sm leading-relaxed text-mute">
            {craftedDreams.description}
          </p>

          <a href="#contact" className="btn btn-ghost relative">
            {craftedDreams.cta} <span aria-hidden="true">→</span>
          </a>
        </Reveal>
      </div>
    </section>
  );
}
