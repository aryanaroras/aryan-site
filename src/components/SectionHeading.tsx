import Reveal from "./Reveal";

export default function SectionHeading({
  file,
  eyebrow,
  title,
  description,
}: {
  file: string;
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <Reveal className="mb-10 max-w-2xl sm:mb-14">
      <p className="mb-3 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs">
        <span className="rounded-md border border-edge bg-frost px-2 py-1 text-aurora">{file}</span>
        <span className="text-ice">{`// ${eyebrow}`}</span>
      </p>
      <h2 className="mb-4 font-mono text-2xl font-bold tracking-tight text-ink sm:text-4xl">{title}</h2>
      {description && <p className="leading-relaxed text-mute">{description}</p>}
    </Reveal>
  );
}
