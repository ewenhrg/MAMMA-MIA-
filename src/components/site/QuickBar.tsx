"use client";

import { useEffect, useState } from "react";

/**
 * Mobile-only bar (Directions / The menu). It slides in once the hero buttons
 * have scrolled out of view, so it never doubles them.
 */
export function QuickBar({
  label,
  directionsHref,
  directions,
  menu,
}: {
  label: string;
  directionsHref: string;
  directions: string;
  menu: string;
}) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const target = document.querySelector(".hero__actions");
    if (!target) return;
    const observer = new IntersectionObserver(([entry]) =>
      setVisible(!entry.isIntersecting),
    );
    observer.observe(target);
    return () => observer.disconnect();
  }, []);

  return (
    <nav className={visible ? "quick is-on" : "quick"} aria-label={label}>
      <a
        className="btn btn--gold"
        href={directionsHref}
        target="_blank"
        rel="noopener"
        data-track="Directions"
        data-place="quick-bar"
      >
        {directions}
      </a>
      <a className="btn btn--line" href="#carte">
        {menu}
      </a>
    </nav>
  );
}
