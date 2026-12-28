"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { ACADEMY_CLOSING_COPY } from "@/content/academyPage";

interface AcademyClosingCtaProps {
  onOpenWaitlist: () => void;
}

export function AcademyClosingCta({ onOpenWaitlist }: AcademyClosingCtaProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());

  return (
    <section className="py-12 pb-24 sm:py-16 sm:pb-28 lg:pb-24">
      <div className="mx-auto w-full max-w-[1320px] px-4 sm:px-6">
        <div className="relative overflow-hidden rounded-[32px] bg-[#222222] px-7 py-12 text-white shadow-[0_28px_70px_-24px_rgba(34,34,34,0.38)] sm:px-12 sm:py-14 lg:px-16">
          {/* Ambient drifting glow orbs */}
          <motion.div
            aria-hidden="true"
            animate={
              prefersReducedMotion
                ? undefined
                : { x: [0, 20, -10, 0], y: [0, -14, 10, 0] }
            }
            transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
            className="pointer-events-none absolute -top-24 -right-20 h-72 w-72 rounded-full bg-[#FF7448]/22 blur-[76px]"
          />
          <motion.div
            aria-hidden="true"
            animate={
              prefersReducedMotion
                ? undefined
                : { x: [0, -18, 12, 0], y: [0, 14, -10, 0] }
            }
            transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
            className="pointer-events-none absolute -bottom-24 left-[15%] h-64 w-64 rounded-full bg-[#5468C4]/24 blur-[72px]"
          />

          {/* Subtle rotating dashed ring */}
          <motion.svg
            aria-hidden="true"
            viewBox="0 0 260 260"
            fill="none"
            animate={prefersReducedMotion ? undefined : { rotate: 360 }}
            transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
            className="pointer-events-none absolute -right-12 -bottom-16 hidden h-64 w-64 text-white/10 lg:block"
          >
            <circle
              cx="130"
              cy="130"
              r="112"
              stroke="currentColor"
              strokeWidth="1.2"
              strokeDasharray="6 10"
            />
          </motion.svg>

          <div className="relative z-10 flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/8 px-3.5 py-1 font-mono text-[10.5px] uppercase tracking-[0.12em] text-white/85">
                <span className="h-1.5 w-1.5 rounded-full bg-[#FF7448]" />
                {ACADEMY_CLOSING_COPY.eyebrow}
              </span>
              <h2 className="mt-4 font-sans text-[clamp(28px,3.6vw,44px)] font-medium leading-[1.08] tracking-[-0.03em] text-white">
                {ACADEMY_CLOSING_COPY.heading}
              </h2>
              <p className="mt-3 text-[16px] leading-[1.6] text-white/70">
                {ACADEMY_CLOSING_COPY.subtext}
              </p>
            </div>

            <motion.button
              type="button"
              whileHover={prefersReducedMotion ? undefined : { y: -2 }}
              whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
              onClick={onOpenWaitlist}
              className="inline-flex min-h-[54px] shrink-0 items-center gap-2.5 rounded-full bg-[#FF7448] px-8 py-3.5 text-[15.5px] font-medium text-white shadow-[0_14px_32px_-8px_rgba(255,116,72,0.55)] transition-colors hover:bg-[#E85C30] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <span>{ACADEMY_CLOSING_COPY.cta}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </motion.button>
          </div>
        </div>
      </div>
    </section>
  );
}
