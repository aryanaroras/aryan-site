import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { skills, type SkillTile } from "@/lib/data";

const category: Record<SkillTile["category"], { label: string; color: string }> = {
  security: { label: "SEC //", color: "text-lilac" },
  dev: { label: "DEV //", color: "text-ice" },
  ai: { label: "AI //", color: "text-aurora" },
  aerial: { label: "OPS //", color: "text-ember" },
};

// Bento spans only kick in once there are enough columns to honour them.
const spans: Record<NonNullable<SkillTile["span"]>, string> = {
  "col-span-2": "sm:col-span-2",
  "row-span-2": "lg:row-span-2",
  "col-span-2 row-span-2": "sm:col-span-2 lg:row-span-2",
};

export default function SkillsGrid() {
  return (
    <section id="skills" className="relative px-4 py-20 sm:px-6 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          file="skills.config"
          eyebrow="System modules"
          title="Skills, loaded."
          description="A bento view of the stack — offensive security, full-stack development, applied AI, and autonomous aerial systems."
        />

        <div className="grid auto-rows-[minmax(10.5rem,auto)] grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {skills.map((skill, i) => {
            const { label, color } = category[skill.category];
            // The final tile stretches to close the last row of the grid.
            const span = i === skills.length - 1 ? "sm:col-span-2 lg:col-span-4" : skill.span ? spans[skill.span] : "";

            return (
              <Reveal
                key={skill.title}
                delay={(i % 4) * 0.06}
                className={`frost lift flex flex-col justify-between gap-6 rounded-xl p-5 ${span}`}
              >
                <p className="flex items-center justify-between font-mono text-[11px]">
                  <span className={color}>{label}</span>
                  <span className="text-faint">mod_{String(i + 1).padStart(2, "0")}</span>
                </p>
                <div>
                  <h3 className="mb-2 font-mono text-base font-bold text-ink">{skill.title}</h3>
                  <p className="text-sm leading-relaxed text-mute">{skill.description}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
