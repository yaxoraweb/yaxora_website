import React from "react";

const ORBIT_PROPS = {
  cx: 440,
  cy: 456,
  rx: 356,
  ry: 170,
  transform: "rotate(9 440 456)",
  pathLength: 1000,
  fill: "none",
} as const;

/**
 * Pure SVG orbiting streaks and leading dots aligned to the outer dashed
 * blueprint ring on the floor of hero-blueprint-3d.png (886 x 674).
 * One streak in periwinkle blue (#5468C4) and one opposite in coral orange (#FF7448).
 * Masked so streaks vanish cleanly behind the laptop, glass panel, books, and scroll.
 */
export function HeroOrbit() {
  return (
    <svg
      viewBox="0 0 886 674"
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
      className="yaxora-orbit-layer pointer-events-none absolute inset-0 h-full w-full"
    >
      <defs>
        <filter id="yaxora-orbit-mask-soften" x="-5%" y="-5%" width="110%" height="110%">
          <feGaussianBlur stdDeviation="2" />
        </filter>

        <mask id="yaxora-hero-occlusion-mask">
          {/* White = orbit visible (blueprint floor) */}
          <rect width="886" height="674" fill="white" />

          {/* Black = hidden behind 3D objects, slightly softened edges */}
          <g fill="black" filter="url(#yaxora-orbit-mask-soften)">
            {/* Laptop screen + keyboard base */}
            <path d="M335 20 L665 170 L665 205 L650 385 L610 475 L408 602 L385 595 L82 440 L82 415 L265 292 L300 280 L325 35 Z" />
            {/* Floating glass UI panel */}
            <path d="M285 55 L555 182 L548 250 L502 365 L238 242 L245 175 Z" />
            {/* Stacked coral notebooks */}
            <path d="M635 250 L795 275 L818 320 L810 385 L675 435 L625 390 Z" />
            {/* Rolled certificate scroll + ribbon */}
            <path d="M540 540 L748 395 L802 428 L788 492 L598 618 L540 582 Z" />
          </g>
        </mask>
      </defs>

      <g mask="url(#yaxora-hero-occlusion-mask)">
        {/* Periwinkle blue streak + leading dot */}
        <ellipse
          {...ORBIT_PROPS}
          stroke="#5468C4"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeDasharray="80 920"
          className="yaxora-orbit-streak"
        />
        <ellipse
          {...ORBIT_PROPS}
          stroke="#5468C4"
          strokeWidth="4.5"
          strokeLinecap="round"
          strokeDasharray="0.1 999.9"
          className="yaxora-orbit-dot"
        />

        {/* Opposite coral orange streak + leading dot (half lap offset: -10s) */}
        <ellipse
          {...ORBIT_PROPS}
          stroke="#FF7448"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeDasharray="80 920"
          style={{ animationDelay: "-10s" }}
          className="yaxora-orbit-streak"
        />
        <ellipse
          {...ORBIT_PROPS}
          stroke="#FF7448"
          strokeWidth="4.5"
          strokeLinecap="round"
          strokeDasharray="0.1 999.9"
          style={{ animationDelay: "-10s" }}
          className="yaxora-orbit-dot"
        />
      </g>
    </svg>
  );
}
