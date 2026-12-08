import type { CSSProperties } from "react";
import LinkedInLink from "@/components/LinkedInLink";
import { landing } from "@/lib/data";

// Each block of the intro starts a moment after the one above it.
const after = (seconds: number): CSSProperties => ({ animationDelay: `${seconds}s` });

export default function Home() {
  return (
    // The whole block is centred, so nothing drifts into a corner on wide or tall screens.
    <main className="flex min-h-svh flex-1 flex-col items-center justify-center px-5 py-8 short:py-2">
      <div className="w-full max-w-4xl">
        <header className="rise flex flex-wrap items-center justify-between gap-x-6 gap-y-2 pb-4 short:pb-2">
          <p className="text-lg font-semibold tracking-tight sm:text-xl">{landing.name}</p>
          <p className="flex items-center gap-2.5 text-sm text-mute">
            <span aria-hidden="true" className="h-1.5 w-1.5 animate-pulse rounded-full bg-glow-amber" />
            {landing.status}
          </p>
        </header>
        <div aria-hidden="true" className="rule draw" />

        <section className="py-8 short:py-4 flat:py-2">
          <p style={after(0.2)} className="rise font-mono text-xs tracking-[0.16em] text-glow-cyan uppercase sm:text-sm">
            {landing.role}
          </p>

          <h1 className="headline mt-4 font-semibold short:mt-2">
            <span style={after(0.35)} className="unveil">
              {landing.headline[0]}
            </span>
            <span style={after(0.6)} className="unveil blue-text">
              {landing.headline[1]}
            </span>
          </h1>

          <ul className="mt-5 space-y-1 border-l-2 border-glow-cyan/60 pl-4 text-sm font-medium sm:text-base short:mt-3 short:space-y-0 short:text-[13px]">
            {landing.highlights.map((item, index) => (
              <li key={item} style={after(0.85 + index * 0.1)} className="rise">
                {item}
              </li>
            ))}
          </ul>

          <div style={after(1.15)} className="rise mt-5 flex gap-3 short:mt-3">
            <a href={`mailto:${landing.email}`} className="btn btn-main flex-1 sm:flex-none">
              Email me
            </a>
            <LinkedInLink username={landing.linkedin} className="btn flex-1 sm:flex-none">
              LinkedIn
            </LinkedInLink>
          </div>

          {/* Stacked on phones, side by side from tablet width up. */}
          <h2
            style={after(1.25)}
            className="rise mt-7 font-mono text-[11px] tracking-[0.18em] text-mute uppercase short:mt-4 flat:sr-only"
          >
            Previously
          </h2>
          <ul className="mt-3 grid gap-3 md:grid-cols-3 md:gap-5 short:mt-2 short:gap-2 flat:grid-cols-3 flat:gap-3">
            {landing.experience.map((job, index) => (
              <li key={job.company} style={after(1.35 + index * 0.12)} className="rise border-t border-edge pt-2.5 short:pt-1.5">
                <p className="text-base font-semibold text-glow-cyan sm:text-[17px] short:text-[15px]">{job.company}</p>
                <p className="mt-0.5 text-sm leading-snug text-ink/90 sm:text-[15px] short:text-sm">{job.work}</p>
              </li>
            ))}
          </ul>
        </section>

        <div aria-hidden="true" style={after(1.8)} className="rule draw" />
        <footer style={after(1.9)} className="rise pt-4 font-mono text-xs leading-relaxed text-mute short:pt-2">
          <p className="text-balance text-ink">{landing.education}</p>
          <div className="mt-3 flex flex-col items-start sm:flex-row sm:gap-8 short:mt-1.5">
            <a href={`mailto:${landing.email}`} className="detail">
              {landing.email}
            </a>
            <LinkedInLink username={landing.linkedin} className="detail">
              linkedin.com/in/{landing.linkedin}
            </LinkedInLink>
          </div>
        </footer>
      </div>
    </main>
  );
}
