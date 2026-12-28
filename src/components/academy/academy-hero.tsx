"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowRight } from "lucide-react";
import {
  ACADEMY_COURSE_OPTIONS,
  ACADEMY_DURATION_DAYS,
  ACADEMY_FORMATTED_PRICE,
  ACADEMY_HERO_COPY,
} from "@/content/academyPage";

interface AcademyHeroProps {
  onOpenWaitlist: () => void;
}

export function AcademyHero({ onOpenWaitlist }: AcademyHeroProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [topicIdx, setTopicIdx] = useState(0);

  useEffect(() => {
    if (prefersReducedMotion) return;
    const id = window.setInterval(() => {
      setTopicIdx((prev) => (prev + 1) % ACADEMY_COURSE_OPTIONS.length);
    }, 2600);
    return () => window.clearInterval(id);
  }, [prefersReducedMotion]);

  const activeTopic =
    ACADEMY_COURSE_OPTIONS[topicIdx] ?? ACADEMY_COURSE_OPTIONS[0];

  return (
    <section
      id="what-were-launching"
      className="bg-yaxora-grid relative scroll-mt-[92px] overflow-hidden pt-12 pb-16 sm:pt-16 sm:pb-20 lg:flex lg:min-h-[calc(100svh-84px)] lg:items-center lg:py-12"
    >
      {/* Subtle bottom fade */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#FFF9F6] to-transparent"
      />

      <div className="relative mx-auto w-full max-w-[1320px] px-4 sm:px-6">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* LEFT — Sculptural Minimal Headline */}
          <div className="lg:col-span-6 xl:col-span-7">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.4 }}
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-[#E4DED7] bg-white px-3.5 py-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-[#222222]">
                <span className="relative flex h-2 w-2">
                  {!prefersReducedMotion && (
                    <motion.span
                      aria-hidden="true"
                      animate={{ scale: [1, 2.2], opacity: [0.65, 0] }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: "easeOut",
                      }}
                      className="absolute inset-0 rounded-full bg-[#FF7448]"
                    />
                  )}
                  <span className="relative h-2 w-2 rounded-full bg-[#FF7448]" />
                </span>
                <span>{ACADEMY_HERO_COPY.badge}</span>
              </span>
            </motion.div>

            <motion.h1
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: prefersReducedMotion ? 0 : 0.5,
                delay: prefersReducedMotion ? 0 : 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mt-6 font-sans text-[clamp(44px,6.2vw,78px)] font-medium leading-[1.0] tracking-[-0.042em] text-[#222222]"
            >
              <span className="block">
                {ACADEMY_HERO_COPY.headingPrefix}
                <span className="font-accent italic font-normal text-[#FF7448]">
                  {ACADEMY_HERO_COPY.headingAccent}
                </span>
              </span>
              <span className="mt-1 block">
                {ACADEMY_HERO_COPY.headingSuffix.trim()}
              </span>
            </motion.h1>

            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: prefersReducedMotion ? 0 : 0.45,
                delay: prefersReducedMotion ? 0 : 0.14,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mt-6 max-w-[44ch] text-[17px] leading-[1.6] text-[#6B655F] sm:text-[18.5px]"
            >
              {ACADEMY_HERO_COPY.subtext}
            </motion.p>

            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: prefersReducedMotion ? 0 : 0.45,
                delay: prefersReducedMotion ? 0 : 0.2,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mt-9 flex flex-wrap items-center gap-6"
            >
              <button
                type="button"
                onClick={onOpenWaitlist}
                className="inline-flex min-h-[52px] items-center gap-2.5 rounded-full bg-[#FF7448] px-8 py-3 text-[15px] font-medium text-white shadow-[0_14px_30px_-10px_rgba(255,116,72,0.55)] transition-colors hover:bg-[#E85C30] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5468C4]"
              >
                <span>{ACADEMY_HERO_COPY.primaryCta}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <a
                href="#the-45-day-line"
                className="inline-flex min-h-[44px] items-center gap-1.5 text-[15px] font-medium text-[#222222] underline decoration-[#E4DED7] underline-offset-8 transition-colors hover:text-[#5468C4] hover:decoration-[#5468C4]"
              >
                <span>{ACADEMY_HERO_COPY.secondaryCta}</span>
                <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </a>
            </motion.div>
          </div>

          {/* RIGHT — Crisp 2x2 Editorial Bento Grid */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: prefersReducedMotion ? 0 : 0.55,
              delay: prefersReducedMotion ? 0 : 0.14,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="grid grid-cols-2 gap-3.5 sm:gap-4 lg:col-span-6 xl:col-span-5"
          >
            {/* Bento 1: Live pulse & rotating topic */}
            <div className="col-span-2 flex flex-col justify-between rounded-[26px] border border-[#FF9B78]/35 bg-[#FFF4EC] p-6 sm:p-7">
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#C94A22]">
                  <span className="h-2 w-2 rounded-full bg-[#FF7448]" />
                  Live online · Batch-wise
                </span>

                <div className="flex items-end gap-1" aria-hidden="true">
                  {[0, 1, 2, 3].map((bar) => (
                    <motion.span
                      key={bar}
                      animate={
                        prefersReducedMotion
                          ? undefined
                          : { scaleY: [0.35, 1.1, 0.5, 0.9, 0.35] }
                      }
                      transition={{
                        duration: 1.4,
                        repeat: Infinity,
                        delay: bar * 0.16,
                        ease: "easeInOut",
                      }}
                      style={{ transformOrigin: "bottom" }}
                      className="h-3.5 w-1 rounded-full bg-[#FF7448]"
                    />
                  ))}
                </div>
              </div>

              <div className="mt-7 flex items-end justify-between gap-3">
                <div className="min-w-0">
                  <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#6B655F]">
                    {ACADEMY_HERO_COPY.classroomTopicEyebrow}
                  </p>
                  <div className="mt-1 min-h-[30px] overflow-hidden">
                    <AnimatePresence mode="wait">
                      <motion.p
                        key={activeTopic.value}
                        initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
                        transition={{ duration: prefersReducedMotion ? 0 : 0.24 }}
                        className="truncate font-sans text-[22px] font-medium tracking-[-0.025em] text-[#222222]"
                      >
                        {activeTopic.label}
                      </motion.p>
                    </AnimatePresence>
                  </div>
                </div>

                <a
                  href="#what-should-we-teach"
                  className="inline-flex h-9 shrink-0 items-center gap-1 rounded-full bg-white px-3.5 text-[12.5px] font-medium text-[#222222] shadow-xs transition-colors hover:text-[#FF7448]"
                >
                  Vote
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Bento 2: Duration */}
            <div className="flex min-h-[150px] flex-col justify-between rounded-[26px] border border-[#E4DED7] bg-[#FFFFFF] p-6">
              <span className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#6B655F]">
                Duration
              </span>
              <div>
                <p className="font-sans text-[42px] font-semibold leading-none tracking-[-0.04em] tabular-nums text-[#222222]">
                  {ACADEMY_DURATION_DAYS}
                </p>
                <p className="mt-1.5 text-[13.5px] text-[#6B655F]">
                  days per course
                </p>
              </div>
            </div>

            {/* Bento 3: Price */}
            <div className="flex min-h-[150px] flex-col justify-between rounded-[26px] border border-[#5468C4]/25 bg-[#D3E1FF] p-6">
              <span className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#39428F]">
                Price
              </span>
              <div>
                <p className="font-sans text-[34px] font-semibold leading-none tracking-[-0.035em] tabular-nums text-[#222222] sm:text-[36px]">
                  {ACADEMY_FORMATTED_PRICE}
                </p>
                <p className="mt-1.5 text-[13.5px] text-[#39428F]/85">
                  per course
                </p>
              </div>
            </div>

            {/* Bento 4: Core promise */}
            <div className="col-span-2 flex items-center justify-between gap-4 rounded-[26px] bg-[#222222] px-6 py-5 text-white sm:px-7">
              <div>
                <p className="font-sans text-[16.5px] font-medium leading-[1.35] text-white">
                  Real sessions with a teacher.
                </p>
                <p className="mt-0.5 text-[13.5px] text-white/60">
                  Not pre-recorded videos.
                </p>
              </div>
              <a
                href="#what-should-we-teach"
                aria-label="Choose topics"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-[#FF7448]"
              >
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
