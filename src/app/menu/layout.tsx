import type { ReactNode } from "react";
import type { Metadata, Viewport } from "next";
import { siteConfig } from "@/config/site";
import { preloadFonts } from "@/lib/fonts";
import "../fonts.css";
import "../globals.css";

/* Same type as the public site: Forum titles, Jost text.
   They are wired into the Tailwind font tokens through the inline style below. */
const fontTokens = {
  "--font-display": "var(--font-forum), Georgia, serif",
  "--font-body": "var(--font-jost), system-ui, sans-serif",
  // Forum has a single weight: never fake a bold version of it.
  fontSynthesisWeight: "none",
} as React.CSSProperties;

export const viewport: Viewport = {
  themeColor: "#0b2530",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export const metadata: Metadata = {
  title: `Menu — ${siteConfig.shortName}`,
  description: "Menu · Mamma Mia Beach Club, Hurghada",
  robots: { index: false, follow: false, googleBot: { index: false, follow: false } },
  alternates: { canonical: "/menu" },
};

export default function MenuLayout({ children }: { children: ReactNode }) {
  preloadFonts("jost-latin", "forum-latin", "jost-cyrillic", "forum-cyrillic");
  return (
    <html
      lang="en"
      style={fontTokens}
      data-mood="day"
    >
      <body className="min-h-dvh antialiased">{children}</body>
    </html>
  );
}
