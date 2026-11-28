import CopyButton from "@/components/CopyButton";
import TerminalWindow, { Prompt } from "@/components/TerminalWindow";
import { landing } from "@/lib/data";

const delay = (seconds: number) => ({ animationDelay: `${seconds}s` });

export default function Home() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center px-4 pt-6 pb-16 text-center sm:px-6">
      <div className="rise frost mb-6 w-full max-w-md overflow-hidden rounded-lg sm:mb-8">
        <p className="flex items-center justify-center gap-2.5 px-4 py-2.5 font-mono text-[11px] text-ember sm:text-xs">
          <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 animate-pulse rounded-full bg-ember" />
          {landing.banner}
        </p>
        <div aria-hidden="true" className="h-0.5 overflow-hidden bg-ember/15">
          <div className="loader h-full w-2/7 bg-ember" />
        </div>
      </div>

      <h1
        style={delay(0.1)}
        className="rise headline max-w-5xl font-mono text-[clamp(1.9rem,7vw,4.25rem)] leading-[1.15] font-bold tracking-tight text-balance uppercase"
      >
        <span className="block">{landing.headline[0]}</span>
        <span className="block">{landing.headline[1]}</span>
      </h1>

      <div style={delay(0.25)} className="rise mt-7 w-full max-w-2xl sm:mt-8">
        <TerminalWindow title="aryan@winter: ~">
          <div className="space-y-4 p-5 sm:px-7 sm:py-6">
            <div className="space-y-2">
              <Prompt command="whoami" />
              <h2 className="font-mono text-2xl font-bold text-ink sm:text-3xl">{landing.name}</h2>
            </div>

            <div className="space-y-2">
              <Prompt command="cat role.txt" />
              <p className="font-mono text-sm text-ice sm:text-base">{landing.role}</p>
            </div>

            <div className="space-y-3">
              <Prompt command="contact --email" />
              <div className="flex flex-col gap-2 sm:flex-row">
                <a href={`mailto:${landing.email}`} className="btn btn-primary min-w-0 break-all">
                  {landing.email}
                </a>
                <CopyButton value={landing.email} />
              </div>
            </div>

            <p aria-hidden="true" className="font-mono text-sm text-aurora">
              $<span className="cursor" />
            </p>
          </div>
        </TerminalWindow>
      </div>
    </main>
  );
}
