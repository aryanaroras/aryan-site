import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { skills, type SkillTile } from "@/lib/data";

const discipline: Record<SkillTile["category"], string> = {
  security: "Security",
  dev: "Development",
  ai: "Intelligence",
  aerial: "Aerial",
};

export default function SkillsGrid() {
  return (
    <section id="skills" className="px-6 py-24 sm:py-36">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="System modules"
          title="Skills, loaded."
          description="A bento view of the stack — offensive security, full-stack development, applied AI, and autonomous aerial systems."
        />

        <ul className="grid gap-x-16 md:grid-cols-2">
          {skills.map((skill, i) => (
            <li key={skill.title} className="border-t border-line">
              <Reveal delay={(i % 2) * 0.1} className="py-8">
                <p className="label mb-3">{discipline[skill.category]}</p>
                <h3 className="mb-3 text-3xl">{skill.title}</h3>
                <p className="max-w-md text-sm leading-relaxed text-slate">{skill.description}</p>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
