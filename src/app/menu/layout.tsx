import type { ReactNode } from "react";
import type { Metadata, Viewport } from "next";
import { Forum, Jost } from "next/font/google";
import { siteConfig } from "@/config/site";
import "../globals.css";

/* Same type as the public site: Forum titles, Jost text.
   They are wired into the Tailwind font tokens through the inline style below. */
const display = Forum({
  subsets: ["latin", "cyrillic"],
  weight: "400",
  variable: "--font-menu-display",
  display: "swap",
});

const text = Jost({
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-menu-text",
  display: "swap",
});

const fontTokens = {
  "--font-display": "var(--font-menu-display), Georgia, serif",
  "--font-body": "var(--font-menu-text), system-ui, sans-serif",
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
  return (
    <html
      lang="en"
      className={`${display.variable} ${text.variable}`}
      style={fontTokens}
      data-mood="day"
    >
      <body className="min-h-dvh antialiased">{children}</body>
    </html>
  );
}
