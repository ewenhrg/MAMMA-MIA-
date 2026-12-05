"use client";

import { useEffect } from "react";
import { track } from "@vercel/analytics";

/**
 * Sends a Vercel Analytics custom event when a link marked with
 * `data-track` is clicked ("Directions" or "WhatsApp"), with where it sits
 * on the page (`data-place`) and the page language.
 * Custom events show in Vercel only on the Pro and Enterprise plans.
 */
export function ClickTracker({ lang }: { lang: string }) {
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const link = (event.target as Element | null)?.closest<HTMLElement>("[data-track]");
      if (!link?.dataset.track) return;
      track(link.dataset.track, { place: link.dataset.place ?? "unknown", lang });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [lang]);

  return null;
}
