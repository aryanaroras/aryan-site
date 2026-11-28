import CopyButton from "./CopyButton";
import CurrentYear from "./CurrentYear";
import Reveal from "./Reveal";
import TerminalWindow, { Prompt } from "./TerminalWindow";
import { profile } from "@/lib/data";

export default function Footer() {
  return (
    <footer id="contact" className="relative px-4 pt-20 pb-24 sm:px-6 sm:pt-28">
      <div className="mx-auto max-w-6xl">
        <Reveal className="mb-12">
          <TerminalWindow title="contact.sh — aryan@winter">
            <div className="px-5 py-12 text-center sm:px-16 sm:py-16">
              <p className="mb-5 font-mono text-xs text-ice">Open channel {"//"}</p>
              <h2 className="mb-8 font-mono text-2xl font-bold text-balance text-ink sm:text-4xl">
                Let&apos;s build something worth encrypting.
              </h2>
              <div className="mb-5 flex justify-center">
                <Prompt command="./transmit.sh" />
              </div>
              <div className="flex flex-col items-center justify-center gap-2 sm:flex-row">
                <a href={`mailto:${profile.email}`} className="btn btn-primary max-w-full break-all">
                  {profile.email}
                </a>
                <CopyButton value={profile.email} />
              </div>
            </div>
          </TerminalWindow>
        </Reveal>

        <div className="flex flex-wrap items-center justify-between gap-4 rounded-lg border border-edge bg-night/90 px-4 py-3 font-mono text-[11px] text-mute">
          <span>
            © <CurrentYear /> Aryan Arora — All ops logged.
          </span>
          <div className="flex gap-6">
            <a href={profile.instagram} target="_blank" rel="noopener noreferrer" className="py-2 hover:text-ice">
              {profile.handle}
            </a>
            <a href={`mailto:${profile.email}`} className="py-2 hover:text-ice">
              Email
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
