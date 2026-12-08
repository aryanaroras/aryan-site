import LinkedInLink from "@/components/LinkedInLink";
import { landing } from "@/lib/data";

export default function Home() {
  return (
    // The whole block is centred, so nothing drifts into a corner on wide or tall screens.
    <main className="flex min-h-svh flex-1 flex-col items-center justify-center px-5 py-8 short:py-3">
      <div className="rise w-full max-w-4xl">
        <header className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-b border-edge pb-5 short:pb-2">
          <p className="text-lg font-semibold tracking-tight sm:text-xl">{landing.name}</p>
          <p className="flex items-center gap-2.5 text-sm text-mute">
            <span aria-hidden="true" className="h-1.5 w-1.5 animate-pulse rounded-full bg-glow-amber" />
            {landing.status}
          </p>
        </header>

        <section className="py-9 sm:py-12 short:py-3">
          <p className="flex flex-col gap-1 font-mono text-xs tracking-[0.16em] uppercase sm:flex-row sm:gap-3 sm:text-sm">
            <span className="text-glow-cyan">{landing.role}</span>
            <span aria-hidden="true" className="hidden text-mute sm:inline">
              ·
            </span>
            <span className="text-mute">{landing.previously}</span>
          </p>

          <h1 className="headline mt-5 font-semibold short:mt-2">
            <span>{landing.headline[0]}</span>
            <span className="text-faint">{landing.headline[1]}</span>
          </h1>

          <ul className="mt-6 space-y-1.5 border-l-2 border-glow-cyan/60 pl-4 text-sm font-medium sm:text-base short:mt-2 short:space-y-0 short:text-[13px]">
            {landing.highlights.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>

          <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-mute sm:text-base short:mt-2 short:max-w-none short:text-[13px]">
            {landing.lead}
          </p>

          <div className="mt-7 grid gap-3 sm:flex sm:flex-wrap short:mt-3">
            <a href={`mailto:${landing.email}`} className="contact contact-main">
              <span className="contact-label">Email</span>
              <span className="break-all">{landing.email}</span>
            </a>
            <LinkedInLink username={landing.linkedin} className="contact">
              <span className="contact-label">LinkedIn</span>
              <span>{landing.linkedin}</span>
            </LinkedInLink>
          </div>
        </section>

        <footer className="border-t border-edge pt-5 font-mono text-xs text-mute short:pt-2">{landing.education}</footer>
      </div>
    </main>
  );
}
