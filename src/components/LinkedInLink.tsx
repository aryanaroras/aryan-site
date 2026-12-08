"use client";

import type { MouseEvent, ReactNode } from "react";

// Opens the LinkedIn app on phones and tablets, and the website everywhere else.
// The href stays a normal https link, so it still works if scripts are blocked.
export default function LinkedInLink({
  username,
  className,
  children,
}: {
  username: string;
  className?: string;
  children: ReactNode;
}) {
  const webUrl = `https://www.linkedin.com/in/${username}/`;

  function openApp(event: MouseEvent<HTMLAnchorElement>) {
    const ua = navigator.userAgent;

    if (/Android/i.test(ua)) {
      // Android opens the app, or falls back to the website by itself.
      event.preventDefault();
      window.location.href =
        `intent://in/${username}#Intent;package=com.linkedin.android;scheme=linkedin;` +
        `S.browser_fallback_url=${encodeURIComponent(webUrl)};end`;
      return;
    }

    // iPadOS reports itself as a Mac, so also look for a touch screen.
    const isIOS = /iPhone|iPad|iPod/i.test(ua) || (/Macintosh/i.test(ua) && navigator.maxTouchPoints > 1);
    if (!isIOS) return;

    event.preventDefault();
    const fallback = window.setTimeout(() => {
      window.location.href = webUrl;
    }, 1200);
    // If the app took over, the page is hidden: cancel the website fallback.
    document.addEventListener(
      "visibilitychange",
      () => {
        if (document.hidden) window.clearTimeout(fallback);
      },
      { once: true },
    );
    window.location.href = `linkedin://in/${username}`;
  }

  return (
    <a href={webUrl} target="_blank" rel="noopener noreferrer" onClick={openApp} className={className}>
      {children}
    </a>
  );
}
