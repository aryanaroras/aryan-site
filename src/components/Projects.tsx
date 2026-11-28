import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { projects, type Project } from "@/lib/data";

const statusColor: Record<Project["status"], string> = {
  operational: "text-aurora",
  "in field": "text-ice",
  archived: "text-faint",
};

const slug = (title: string) =>
  title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

export default function Projects() {
  return (
    <section id="projects" className="relative px-4 py-20 sm:px-6 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          file="~/operations"
          eyebrow="Field log"
          title="Operations & builds."
          description="Selected work spanning security tooling, autonomous flight, and applied AI. Status reflects current deployment state."
        />

        <div className="grid gap-5 md:grid-cols-2">
          {projects.map((project, i) => (
            <Reveal
              as="article"
              key={project.title}
              delay={(i % 2) * 0.1}
              className="frost lift flex flex-col overflow-hidden rounded-xl"
            >
              <div className="flex items-center justify-between gap-3 border-b border-edge bg-night/50 px-5 py-2.5 font-mono text-[11px]">
                <span className="min-w-0 truncate text-faint">~/operations/{slug(project.title)}</span>
                <span className={`shrink-0 ${statusColor[project.status]}`}>● {project.status}</span>
              </div>

              <div className="flex flex-1 flex-col p-5 sm:p-7">
                <p className="mb-2 font-mono text-[11px] text-faint">Project // {String(i + 1).padStart(2, "0")}</p>
                <h3 className="mb-2 font-mono text-xl font-bold text-ink sm:text-2xl">{project.title}</h3>
                <p className="mb-4 text-sm text-ice">{project.summary}</p>
                <p className="mb-6 flex-1 text-sm leading-relaxed text-mute">{project.description}</p>

                <ul className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <li key={tag} className="rounded-md border border-edge px-2.5 py-1 font-mono text-[11px] text-mute">
                      {tag}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
