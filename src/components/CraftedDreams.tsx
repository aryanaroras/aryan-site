import Reveal from "./Reveal";
import { craftedDreams } from "@/lib/data";

export default function CraftedDreams() {
  return (
    <section id="crafted-dreams" className="bg-ink px-6 py-28 text-center text-snow sm:py-44">
      <Reveal className="mx-auto max-w-3xl">
        <p className="label mb-8 !text-snow/70">A different canvas</p>

        <h2 className="mb-8 !font-crafted text-[clamp(3.75rem,14vw,8.5rem)] leading-none">{craftedDreams.name}</h2>

        <p className="mb-6 font-serif text-2xl italic sm:text-3xl">{craftedDreams.tagline}</p>
        <p className="mx-auto mb-12 max-w-xl text-sm leading-loose text-snow/75">{craftedDreams.description}</p>

        <a href="#contact" className="btn !border-snow/60 hover:!bg-snow hover:!text-ink">
          {craftedDreams.cta}
        </a>
      </Reveal>
    </section>
  );
}
