import type { ReactNode } from "react";
import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Hanken_Grotesk } from "next/font/google";
import { siteConfig } from "@/config/site";
import "../globals.css";

/* Same type as the public site: Cormorant Garamond titles, Hanken Grotesk text.
   They are wired into the Tailwind font tokens through the inline style below. */
const display = Cormorant_Garamond({
  subsets: ["latin", "cyrillic"],
  weight: ["500", "600", "700"],
  variable: "--font-menu-display",
  display: "swap",
});

const text = Hanken_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-menu-text",
  display: "swap",
});

const fontTokens = {
  "--font-display": "var(--font-menu-display), Georgia, serif",
  "--font-body": "var(--font-menu-text), system-ui, sans-serif",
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
