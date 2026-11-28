import CopyButton from "@/components/CopyButton";
import Landscape from "@/components/Landscape";
import { landing } from "@/lib/data";

const delay = (seconds: number) => ({ animationDelay: `${seconds}s` });

export default function Home() {
  return (
    <main className="flex min-h-svh flex-1 flex-col items-center text-center">
      <div className="flex w-full flex-1 flex-col items-center justify-center px-6 pt-8">
        <p className="rise label mb-6 flex items-center gap-3 !text-ember max-sm:!tracking-[0.14em] sm:mb-8">
          <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 animate-pulse rounded-full bg-ember" />
          {landing.banner}
        </p>

        <h1 style={delay(0.15)} className="rise max-w-5xl text-[clamp(2.4rem,min(10vw,11svh),6.25rem)] leading-[1.02] font-light">
          <span className="block">{landing.headline[0]}</span>
          <span className="block text-slate italic">{landing.headline[1]}</span>
        </h1>

        <span aria-hidden="true" style={delay(0.35)} className="rise my-5 block h-8 w-px shrink-0 bg-ink/30 sm:my-7 sm:h-10" />

        <div style={delay(0.45)} className="rise">
          <h2 className="text-3xl sm:text-4xl">{landing.name}</h2>
          <p className="label mt-3 !text-slate">{landing.role}</p>

          <div className="mt-5 flex flex-col items-center">
            <a href={`mailto:${landing.email}`} className="link max-w-full font-serif text-[clamp(1.05rem,5.2vw,1.5rem)] [overflow-wrap:anywhere]">
              {landing.email}
            </a>
            <CopyButton value={landing.email} />
          </div>
        </div>
      </div>

      {/* In the flow, not behind it, so text never lands on the darker ridges. */}
      <Landscape className="h-[22svh] min-h-28 shrink-0" />
    </main>
  );
}
