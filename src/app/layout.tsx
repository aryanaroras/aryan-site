import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import SnowToggle from "@/components/SnowToggle";
import WinterBackground from "@/components/WinterBackground";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const title = "Aryan Arora — Cyber Risk Analyst";
const description =
  "Aryan Arora — Cyber Risk Analyst working across VAPT, red teaming, SOC and UAS/drones. Silent in the network, autonomous in the air.";

export const metadata: Metadata = {
  metadataBase: new URL("https://aryanarora.co"),
  title,
  description,
  openGraph: { title, description, siteName: "Aryan Arora", type: "website" },
};

export const viewport: Viewport = {
  themeColor: "#030014",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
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
        <WinterBackground />
        {children}
        <SnowToggle />
      </body>
    </html>
  );
}
