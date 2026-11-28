import Reveal from "./Reveal";

export default function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <Reveal className="mb-14 grid gap-5 sm:mb-20 lg:grid-cols-[1.4fr_1fr] lg:items-end lg:gap-16">
      <div>
        <p className="label mb-4">{eyebrow}</p>
        <h2 className="text-5xl leading-none font-light sm:text-7xl">{title}</h2>
      </div>
      {description && <p className="max-w-md leading-relaxed text-slate lg:pb-2">{description}</p>}
    </Reveal>
  );
}
