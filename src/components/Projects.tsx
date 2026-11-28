import Plate from "./Plate";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { projects } from "@/lib/data";

export default function Projects() {
  return (
    <section id="projects" className="px-6 py-24 sm:py-36">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Field log"
          title="Operations & builds."
          description="Selected work spanning security tooling, autonomous flight, and applied AI. Status reflects current deployment state."
        />

        {/* The offset second column gives the page a gallery rhythm. */}
        <div className="grid gap-x-12 gap-y-20 md:grid-cols-2">
          {projects.map((project, i) => (
            <Reveal as="article" key={project.title} className={`group ${i % 2 ? "md:translate-y-20" : ""}`}>
              <div className="mb-7 overflow-hidden rounded-t-[12rem]">
                <Plate index={i} />
              </div>

              <p className="label mb-3 flex justify-between gap-4">
                <span>Project {String(i + 1).padStart(2, "0")}</span>
                <span className="!text-ember">{project.status}</span>
              </p>
              <h3 className="mb-2 text-4xl">{project.title}</h3>
              <p className="mb-4 font-serif text-xl leading-snug text-slate italic">{project.summary}</p>
              <p className="mb-5 text-sm leading-relaxed text-slate">{project.description}</p>

              <ul className="flex flex-wrap gap-x-5 gap-y-1 border-t border-line pt-4">
                {project.tags.map((tag) => (
                  <li key={tag} className="label">
                    {tag}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
        {/* Room for the offset column. */}
        <div aria-hidden="true" className="hidden h-20 md:block" />
      </div>
    </section>
  );
}
