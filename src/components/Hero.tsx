import Typewriter from "./Typewriter";
import TerminalWindow, { Prompt } from "./TerminalWindow";
import { profile } from "@/lib/data";

const delay = (seconds: number) => ({ animationDelay: `${seconds}s` });

export default function Hero() {
  return (
    <section id="top" className="relative flex min-h-svh flex-col justify-center px-4 pt-28 pb-20 sm:px-6">
      <div className="mx-auto grid w-full max-w-6xl items-center gap-10 lg:grid-cols-[1.25fr_1fr] lg:gap-12">
        <div className="min-w-0">
          <p className="rise mb-5 font-mono text-xs text-ice sm:text-sm">{"// Operator identified"}</p>

          <h1
            style={delay(0.08)}
            className="rise headline mb-6 font-mono text-[clamp(2.25rem,8vw,4rem)] leading-tight font-bold tracking-tight uppercase"
          >
            {profile.name}
          </h1>

          <p className="mb-8 font-mono text-lg font-medium text-ink sm:text-2xl lg:text-[1.65rem]">
            <Typewriter lines={profile.taglineLines} />
          </p>

          <ul style={delay(0.2)} className="rise mb-9 flex max-w-2xl flex-wrap gap-2">
            {profile.tags.map((tag) => (
              <li key={tag} className="rounded-md border border-edge bg-frost/90 px-3 py-1.5 font-mono text-xs text-mute">
                <span aria-hidden="true" className="text-aurora">
                  #
                </span>{" "}
                {tag}
              </li>
            ))}
          </ul>

          <div style={delay(0.32)} className="rise flex flex-wrap items-center gap-3">
            <a href="#projects" className="btn btn-primary">
              View Operations <span aria-hidden="true">→</span>
            </a>
            <a href={profile.instagram} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
              {profile.handle}
            </a>
          </div>
        </div>

        <div style={delay(0.4)} className="rise min-w-0">
          <TerminalWindow title="status.json — aryan@winter">
            <div className="p-5 font-mono text-sm leading-7 sm:p-6">
              <Prompt command="cat status.json" />
              <dl className="mt-3">
                <div aria-hidden="true" className="text-faint">
                  {"{"}
                </div>
                {profile.statusBar.map((item, i) => (
                  <div key={item.label} className="flex flex-wrap gap-x-2 pl-5">
                    <dt className="text-ice">
                      &quot;{item.label}&quot;<span className="text-faint">:</span>
                    </dt>
                    <dd className="text-aurora">
                      &quot;{item.value}&quot;
                      {i < profile.statusBar.length - 1 && <span className="text-faint">,</span>}
                    </dd>
                  </div>
                ))}
                <div aria-hidden="true" className="text-faint">
                  {"}"}
                </div>
              </dl>
              <p aria-hidden="true" className="mt-3 text-aurora">
                $<span className="cursor" />
              </p>
            </div>
          </TerminalWindow>
        </div>
      </div>

      <p
        aria-hidden="true"
        className="absolute bottom-5 left-1/2 hidden -translate-x-1/2 font-mono text-[11px] text-faint sm:block"
      >
        scroll ↓
      </p>
    </section>
  );
}
