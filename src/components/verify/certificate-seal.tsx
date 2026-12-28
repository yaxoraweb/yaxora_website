"use client";

import React, { useId, useMemo } from "react";
import { motion, useReducedMotion } from "framer-motion";

export type CertificateSealVariant = "default" | "draw" | "loading" | "revoked";

interface CertificateSealProps {
  id: string;
  variant?: CertificateSealVariant;
  className?: string;
}

/** Deterministic FNV-1a 32-bit hash for consistent seal geometry per ID. */
function hashString(input: string): number {
  let hash = 0x811c9dc5;
  for (let i = 0; i < input.length; i++) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193);
  }
  return hash >>> 0;
}

function buildRosettePath(
  cx: number,
  cy: number,
  baseR: number,
  amp1: number,
  amp2: number,
  freq1: number,
  freq2: number,
  phase: number,
  steps = 220
): string {
  const pts: string[] = [];
  for (let i = 0; i <= steps; i++) {
    const t = (i / steps) * Math.PI * 2;
    const r =
      baseR +
      amp1 * Math.cos(freq1 * t + phase) +
      amp2 * Math.sin(freq2 * t - phase * 0.6);
    const x = cx + r * Math.cos(t);
    const y = cy + r * Math.sin(t);
    pts.push(`${i === 0 ? "M" : "L"}${x.toFixed(2)},${y.toFixed(2)}`);
  }
  return pts.join(" ") + " Z";
}

/**
 * Purely decorative guilloche rosette seal deterministically derived from certificate ID.
 * Same ID always produces the exact same seal.
 */
export function CertificateSeal({
  id,
  variant = "default",
  className = "",
}: CertificateSealProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const reactId = useId();
  const clipTopId = `seal-clip-top-${reactId}`;
  const clipBottomId = `seal-clip-bot-${reactId}`;

  const geometry = useMemo(() => {
    const seed = hashString(id.trim().toUpperCase() || "YX-26");
    const petals = 8 + (seed % 7); // 8–14 petals
    const secondFreq = petals * 2 - (seed % 3 === 0 ? 1 : 0);
    const baseOuter = 112 + ((seed >>> 4) % 10);
    const baseMid = 84 + ((seed >>> 8) % 8);
    const baseInner = 56 + ((seed >>> 12) % 6);
    const ampOuter = 16 + ((seed >>> 16) % 9);
    const ampMid = 12 + ((seed >>> 20) % 7);
    const phase = ((seed >>> 24) / 255) * Math.PI * 2;

    return {
      petals,
      outerPath: buildRosettePath(
        160,
        160,
        baseOuter,
        ampOuter,
        4.5,
        petals,
        secondFreq,
        phase
      ),
      midPath: buildRosettePath(
        160,
        160,
        baseMid,
        ampMid,
        6,
        petals,
        petals - 2,
        phase + Math.PI / petals
      ),
      innerPath: buildRosettePath(
        160,
        160,
        baseInner,
        9,
        3.5,
        petals,
        secondFreq,
        phase * 1.35
      ),
      accentPath: buildRosettePath(
        160,
        160,
        99,
        14,
        5,
        petals,
        petals + 1,
        phase + 0.5
      ),
      ticks: Array.from({ length: petals * 3 }, (_, i) => {
        const angle = (i / (petals * 3)) * Math.PI * 2 + phase * 0.15;
        const r1 = 143;
        const r2 = i % 3 === 0 ? 151 : 147;
        return {
          x1: 160 + r1 * Math.cos(angle),
          y1: 160 + r1 * Math.sin(angle),
          x2: 160 + r2 * Math.cos(angle),
          y2: 160 + r2 * Math.sin(angle),
        };
      }),
    };
  }, [id]);

  const isRevoked = variant === "revoked";
  const isLoading = variant === "loading";
  const shouldDraw = variant === "draw" && !prefersReducedMotion;

  const strokePrimary = isRevoked ? "#D9A441" : "#5468C4";
  const strokeSoft = isRevoked ? "#EBD095" : "#B8C7F0";
  const fillWash = isRevoked ? "#D9A441" : "#D3E1FF";

  const drawContent = (
    <>
      {/* Subtle tint disk */}
      <circle
        cx="160"
        cy="160"
        r="138"
        fill={fillWash}
        fillOpacity={isLoading ? 0.1 : 0.22}
      />

      {/* Outer concentric hairline rings */}
      <circle
        cx="160"
        cy="160"
        r="152"
        stroke={strokeSoft}
        strokeWidth="1"
        strokeDasharray={isLoading ? "4 6" : undefined}
      />
      <circle cx="160" cy="160" r="141" stroke={strokePrimary} strokeWidth="0.9" strokeOpacity="0.45" />

      {/* Radial calibration ticks */}
      {!isLoading &&
        geometry.ticks.map((t, i) => (
          <line
            key={i}
            x1={t.x1}
            y1={t.y1}
            x2={t.x2}
            y2={t.y2}
            stroke={strokePrimary}
            strokeWidth={i % 3 === 0 ? "1.1" : "0.7"}
            strokeOpacity="0.4"
          />
        ))}

      {/* Interwoven Guilloche Curves */}
      {isLoading ? (
        <motion.path
          d={geometry.outerPath}
          stroke={strokePrimary}
          strokeWidth="1.25"
          strokeOpacity="0.55"
          animate={prefersReducedMotion ? undefined : { opacity: [0.3, 0.75, 0.3] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        />
      ) : shouldDraw ? (
        <>
          <motion.path
            d={geometry.outerPath}
            stroke={strokePrimary}
            strokeWidth="1.35"
            initial={{ pathLength: 0, opacity: 0.2 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          />
          <motion.path
            d={geometry.accentPath}
            stroke={strokePrimary}
            strokeWidth="0.85"
            strokeOpacity="0.55"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 0.55 }}
            transition={{ duration: 0.95, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          />
          <motion.path
            d={geometry.midPath}
            stroke={strokePrimary}
            strokeWidth="1.15"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 0.9, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
          />
          <motion.path
            d={geometry.innerPath}
            stroke={strokePrimary}
            strokeWidth="1"
            strokeOpacity="0.85"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 0.85 }}
            transition={{ duration: 0.75, delay: 0.36, ease: [0.22, 1, 0.36, 1] }}
          />
        </>
      ) : (
        <>
          <path d={geometry.outerPath} stroke={strokePrimary} strokeWidth="1.35" />
          <path
            d={geometry.accentPath}
            stroke={strokePrimary}
            strokeWidth="0.85"
            strokeOpacity="0.55"
          />
          <path d={geometry.midPath} stroke={strokePrimary} strokeWidth="1.15" />
          <path
            d={geometry.innerPath}
            stroke={strokePrimary}
            strokeWidth="1"
            strokeOpacity="0.85"
          />
        </>
      )}

      {/* Quiet center ring */}
      <circle
        cx="160"
        cy="160"
        r="24"
        fill="#FFF9F6"
        stroke={strokePrimary}
        strokeWidth="1.1"
        strokeOpacity="0.65"
      />
      <circle
        cx="160"
        cy="160"
        r="5"
        fill={isRevoked ? "#D9A441" : "#FF7448"}
        fillOpacity={isLoading ? 0.35 : 0.9}
      />
    </>
  );

  return (
    <svg
      viewBox="0 0 320 320"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {isRevoked ? (
        <>
          <defs>
            <clipPath id={clipTopId}>
              <polygon points="0,0 320,0 320,104 0,214" />
            </clipPath>
            <clipPath id={clipBottomId}>
              <polygon points="0,230 320,120 320,320 0,320" />
            </clipPath>
          </defs>
          <g clipPath={`url(#${clipTopId})`} transform="translate(-5,-5)">
            {drawContent}
          </g>
          <g clipPath={`url(#${clipBottomId})`} transform="translate(5,5)">
            {drawContent}
          </g>
          {/* Crisp diagonal fracture line */}
          <line
            x1="12"
            y1="216"
            x2="308"
            y2="112"
            stroke="#D9A441"
            strokeWidth="2"
            strokeDasharray="6 6"
          />
        </>
      ) : (
        drawContent
      )}
    </svg>
  );
}
