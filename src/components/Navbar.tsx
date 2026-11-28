"use client";

import { useEffect, useState } from "react";
import { navLinks, profile } from "@/lib/data";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");

  // Highlight the section currently crossing the middle of the screen.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const href = `#${entry.target.id}`;
          if (entry.isIntersecting) setActive(href);
          else setActive((current) => (current === href ? "" : current));
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    for (const link of navLinks) {
      const section = document.querySelector(link.href);
      if (section) observer.observe(section);
    }
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-edge bg-night/85 pt-[env(safe-area-inset-top)] backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <a href="#top" onClick={() => setOpen(false)} className="py-3 font-mono text-sm font-bold whitespace-nowrap text-ink">
          <span aria-hidden="true" className="mr-2 text-ice">
            ❄
          </span>
          ARORA<span className="text-ice">_OS</span>
        </a>

        <nav aria-label="Sections" className="hidden h-full items-stretch lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              aria-current={active === link.href ? "location" : undefined}
              className="flex items-center border-b-2 border-transparent px-3.5 whitespace-nowrap font-mono text-xs text-mute transition-colors hover:text-ink aria-[current]:border-ice aria-[current]:text-ice"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <a href={`mailto:${profile.email}`} className="btn btn-ghost hidden !min-h-10 lg:inline-flex">
          Transmit {"//"}
        </a>

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          className="btn btn-ghost !px-3 lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
        >
          <span aria-hidden="true">{open ? "✕" : "≡"}</span> menu
        </button>
      </div>

      {open && (
        <nav
          id="mobile-nav"
          aria-label="Sections"
          className="max-h-[calc(100svh-4rem)] overflow-y-auto border-t border-edge bg-night px-4 py-3 sm:px-6 lg:hidden"
        >
          {navLinks.map((link, i) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              aria-current={active === link.href ? "location" : undefined}
              className="flex items-center gap-4 rounded-md px-3 py-3 font-mono text-sm text-mute hover:bg-frost hover:text-ink aria-[current]:text-ice"
            >
              <span aria-hidden="true" className="text-xs text-faint">
                {String(i + 1).padStart(2, "0")}
              </span>
              {link.label}
            </a>
          ))}
          <a
            href={`mailto:${profile.email}`}
            onClick={() => setOpen(false)}
            className="btn btn-primary mt-2 w-full"
          >
            Transmit {"//"}
          </a>
        </nav>
      )}
    </header>
  );
}
