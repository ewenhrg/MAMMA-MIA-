"use client";

import { useEffect, useState } from "react";

/** Opening hours in Hurghada time: 9:00 until 2:00 the next morning. */
const OPENS_AT = 9;
const CLOSES_AT = 2;
const TIME_ZONE = "Africa/Cairo";

const hurghadaHour = () =>
  Number(
    new Intl.DateTimeFormat("en-GB", {
      hour: "numeric",
      hourCycle: "h23",
      timeZone: TIME_ZONE,
    }).format(new Date()),
  );

export const isOpenNow = () => {
  const hour = hurghadaHour();
  return hour >= OPENS_AT || hour < CLOSES_AT;
};

/**
 * "Open now" / "Closed" with a coloured dot, from the visitor's clock read in
 * Hurghada time. The page is static, so the status is only known in the
 * browser: until then the `fallback` text is shown. Rechecked every minute.
 */
export function OpenStatus({
  open,
  closed,
  fallback,
}: {
  open: string;
  closed: string;
  fallback: string;
}) {
  const [state, setState] = useState<"open" | "closed" | null>(null);

  useEffect(() => {
    const update = () => setState(isOpenNow() ? "open" : "closed");
    update();
    const timer = window.setInterval(update, 60_000);
    return () => window.clearInterval(timer);
  }, []);

  if (!state) return <span>{fallback}</span>;

  return (
    <span className={`status status--${state}`} role="status">
      <i aria-hidden="true" />
      {state === "open" ? open : closed}
    </span>
  );
}
