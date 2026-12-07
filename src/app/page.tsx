import { landing } from "@/lib/data";

const delay = (seconds: number) => ({ animationDelay: `${seconds}s` });

export default function Home() {
  return (
    <main className="flex min-h-svh flex-1 flex-col items-center justify-center px-4 py-16 text-center sm:px-6 short:py-6">
      <div className="rise frost mb-10 w-full max-w-md overflow-hidden rounded-full sm:mb-12 short:mb-5">
        <p className="flex items-center justify-center gap-2.5 px-5 py-2.5 font-mono text-[10px] tracking-[0.12em] text-balance text-glow-amber uppercase sm:text-[11px]">
          <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 animate-pulse rounded-full bg-glow-amber" />
          {landing.banner}
        </p>
        <div aria-hidden="true" className="h-0.5 overflow-hidden bg-glow-amber/15">
          <div className="loader h-full w-2/7 bg-glow-amber" />
        </div>
      </div>

      <h1
        style={delay(0.1)}
        className="rise headline max-w-5xl font-mono text-[clamp(1.9rem,7vw,4.25rem)] leading-[1.15] font-bold tracking-tight text-balance uppercase short:text-[clamp(1.6rem,min(7vw,9vh),3rem)]"
      >
        <span className="block">{landing.headline[0]}</span>
        <span className="block">{landing.headline[1]}</span>
      </h1>

      <span
        aria-hidden="true"
        style={delay(0.2)}
        className="rise my-8 block h-px w-40 bg-gradient-to-r from-transparent via-glow-cyan/70 to-transparent sm:my-10 sm:w-64 short:my-4"
      />

      <div style={delay(0.3)} className="rise flex w-full flex-col items-center">
        <h2 className="font-mono text-2xl font-semibold tracking-wide text-ink sm:text-3xl">{landing.name}</h2>
        {/* One line on wider screens; two clean lines, no stray separator, on phones. */}
        <p className="mt-3 flex flex-col gap-1 font-mono text-xs tracking-[0.2em] text-mute uppercase sm:flex-row sm:gap-3 sm:text-sm">
          <span>{landing.role[0]}</span>
          <span aria-hidden="true" className="hidden sm:inline">
            ·
          </span>
          <span>{landing.role[1]}</span>
        </p>
        <a href={`mailto:${landing.email}`} className="btn mt-9 max-w-full break-all short:mt-4">
          {landing.email}
        </a>
      </div>
    </main>
  );
}
