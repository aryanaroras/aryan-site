import CopyButton from "./CopyButton";
import CurrentYear from "./CurrentYear";
import Landscape from "./Landscape";
import Reveal from "./Reveal";
import { profile } from "@/lib/data";

export default function Footer() {
  return (
    <footer id="contact" className="pt-24 sm:pt-36">
      <Reveal className="mx-auto max-w-4xl px-6 text-center">
        <p className="label mb-6">Open channel</p>
        <h2 className="mb-10 text-5xl leading-[1.05] font-light sm:text-7xl">
          Let&apos;s build something worth encrypting.
        </h2>
        <div className="flex flex-col items-center">
          <a href={`mailto:${profile.email}`} className="link max-w-full font-serif text-[clamp(1.05rem,5.2vw,1.875rem)] [overflow-wrap:anywhere]">
            {profile.email}
          </a>
          <CopyButton value={profile.email} />
        </div>
      </Reveal>

      <Landscape className="mt-8 h-64 sm:h-80" />

      <div className="px-6 pb-20">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 border-t border-line pt-6">
          <span className="label">
            © <CurrentYear /> Aryan Arora — All ops logged.
          </span>
          <div className="flex gap-8 text-sm">
            <a href={profile.instagram} target="_blank" rel="noopener noreferrer" className="link">
              {profile.handle}
            </a>
            <a href={`mailto:${profile.email}`} className="link">
              Email
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
