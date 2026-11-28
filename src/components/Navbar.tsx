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
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line bg-paper/90 pt-[env(safe-area-inset-top)] backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-6">
        <a
          href="#top"
          onClick={() => setOpen(false)}
          className="py-2 font-serif text-2xl whitespace-nowrap italic"
        >
          {profile.name}
        </a>

        <nav aria-label="Sections" className="hidden h-full items-stretch gap-8 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              aria-current={active === link.href ? "location" : undefined}
              className="flex items-center border-b border-transparent text-sm whitespace-nowrap text-slate transition-colors hover:text-ink aria-[current]:border-ink aria-[current]:text-ink"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <a href={`mailto:${profile.email}`} className="link hidden text-sm lg:inline-block">
          Transmit
        </a>

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          className="label -mr-3 min-h-11 px-3 !text-ink lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>

      {open && (
        <nav
          id="mobile-nav"
          aria-label="Sections"
          className="max-h-[calc(100svh-4rem)] overflow-y-auto border-t border-line bg-paper px-6 pt-2 pb-6 lg:hidden"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              aria-current={active === link.href ? "location" : undefined}
              className="block border-b border-line py-3 font-serif text-2xl aria-[current]:italic"
            >
              {link.label}
            </a>
          ))}
          <a href={`mailto:${profile.email}`} onClick={() => setOpen(false)} className="btn mt-6 w-full">
            Transmit
          </a>
        </nav>
      )}
    </header>
  );
}
