import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Geist, Great_Vibes } from "next/font/google";
import Snowfall from "@/components/Snowfall";
import SnowToggle from "@/components/SnowToggle";
import "./globals.css";

const bodyFont = Geist({
  variable: "--font-body",
  subsets: ["latin"],
});

const displayFont = Cormorant_Garamond({
  variable: "--font-display",
  weight: ["300", "400", "500"],
  style: ["normal", "italic"],
  subsets: ["latin"],
});

// Substitute for Edwardian Script ITC, which is a paid Monotype font and can't be
// bundled here. Drop a licensed .woff2 into src/app/fonts and switch this to
// next/font/local if you own the license — the --font-script variable is the hook.
const craftedScript = Great_Vibes({
  variable: "--font-script",
  weight: "400",
  subsets: ["latin"],
});

const title = "Aryan Arora — FPV · AI/ML · Security";
const description =
  "Aryan Arora — autonomous FPV systems, AI/ML, and offensive security. Silent in the network, autonomous in the air.";

export const metadata: Metadata = {
  metadataBase: new URL("https://aryanarora.co"),
  title,
  description,
  openGraph: { title, description, siteName: "Aryan Arora", type: "website" },
};

export const viewport: Viewport = {
  themeColor: "#f5f3ee",
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${bodyFont.variable} ${displayFont.variable} ${craftedScript.variable} h-full antialiased`}
    >
      <head>
        {/*
          GitHub Pages serves static files only — it can't send custom HTTP
          response headers, so CSP/referrer-policy are set via <meta> here
          instead. That means header-only protections (X-Frame-Options,
          Permissions-Policy, HSTS) aren't achievable this way; if that
          matters, put Cloudflare (free tier) in front of the domain, since
          it can inject real response headers and a WAF at the edge.
          'unsafe-inline' on script/style is required because this is a
          static export with no server to mint a per-request nonce — Next's
          own hydration scripts and styled-jsx/Tailwind runtime rely on
          inline tags. Acceptable here because the site takes no user input
          anywhere (no forms, no query-param rendering), so there's no
          injection point for that laxer rule to actually exploit.
        */}
        <meta
          httpEquiv="Content-Security-Policy"
          content="default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self' data:; connect-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'"
        />
        <meta name="referrer" content="strict-origin-when-cross-origin" />
      </head>
      <body className="flex min-h-full flex-col">
        <Snowfall />
        {children}
        <SnowToggle />
      </body>
    </html>
  );
}
