import type { Metadata } from "next";
import { preloadFonts } from "@/lib/fonts";
import "../fonts.css";
import "../globals.css";

export const metadata: Metadata = {
  title: "Admin — Mamma Mia",
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  preloadFonts("archivo-latin", "inter-latin", "forum-latin");
  return (
    <html lang="fr" data-mood="night">
      <body className="min-h-dvh bg-night text-cream antialiased">{children}</body>
    </html>
  );
}
