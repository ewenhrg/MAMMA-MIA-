import Image from "next/image";

/**
 * Page loader: the logo's sun rises ray by ray, the name appears, then the
 * curtain lifts (all in CSS, see `.loader` in site.css). Rays are computed
 * here so no client JavaScript is needed. Hidden with reduced motion.
 */
const RAY_COUNT = 21;
const CX = 200;
const CY = 205;
const INNER = 62;

const round = (value: number) => Math.round(value * 100) / 100;

const rays = Array.from({ length: RAY_COUNT }, (_, index) => {
  const t = index / (RAY_COUNT - 1); // 0 → 1, left → right
  const angle = Math.PI - t * Math.PI; // 180° → 0°
  const outer = 150 + 42 * Math.sin(t * Math.PI); // longest at the top
  // Rays rise from the horizon toward the top, both sides at once.
  const fromEdge = Math.min(index, RAY_COUNT - 1 - index);
  return {
    x1: round(CX + INNER * Math.cos(angle)),
    y1: round(CY - INNER * Math.sin(angle)),
    x2: round(CX + outer * Math.cos(angle)),
    y2: round(CY - outer * Math.sin(angle)),
    delay: `${round(0.1 + fromEdge * 0.07)}s`,
  };
});

export function Loader() {
  return (
    <div className="loader" aria-hidden="true">
      <div className="loader__mark">
        <svg className="loader__sun" viewBox="0 0 400 210">
          {rays.map((ray, index) => (
            <line
              key={index}
              x1={ray.x1}
              y1={ray.y1}
              x2={ray.x2}
              y2={ray.y2}
              pathLength={1}
              style={{ animationDelay: ray.delay }}
            />
          ))}
        </svg>
        <Image
          className="loader__word"
          src="/brand/wordmark.png"
          alt=""
          width={1144}
          height={260}
          priority
        />
      </div>
    </div>
  );
}
