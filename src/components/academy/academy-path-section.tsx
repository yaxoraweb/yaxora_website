"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowRight } from "lucide-react";
import {
  ACADEMY_DURATION_DAYS,
  ACADEMY_PATH_COPY,
  ACADEMY_STAGES,
} from "@/content/academyPage";

const CARD_THEMES = [
  {
    bg: "bg-[#FFE4D8]",
    border: "border-[#FF9B78]/45",
    text: "text-[#222222]",
    muted: "text-[#222222]/75",
    pill: "bg-[#FFFFFF]/80 text-[#C94A22]",
    motifColor: "#FF7448",
  },
  {
    bg: "bg-[#D3E1FF]",
    border: "border-[#5468C4]/30",
    text: "text-[#222222]",
    muted: "text-[#222222]/75",
    pill: "bg-[#FFFFFF]/85 text-[#39428F]",
    motifColor: "#5468C4",
  },
  {
    bg: "bg-[#FFFFFF]",
    border: "border-[#E4DED7]",
    text: "text-[#222222]",
    muted: "text-[#6B655F]",
    pill: "bg-[#F6F1EC] text-[#222222]",
    motifColor: "#222222",
  },
  {
    bg: "bg-[#222222]",
    border: "border-[#222222]",
    text: "text-white",
    muted: "text-white/70",
    pill: "bg-white/12 text-[#FF9B78]",
    motifColor: "#FF9B78",
  },
] as const;

function StageMotif({ index, color }: { index: number; color: string }) {
  if (index === 0) {
    // Converging batch circles
    return (
      <svg viewBox="0 0 120 72" fill="none" className="h-16 w-28" aria-hidden="true">
        <circle cx="28" cy="36" r="14" stroke={color} strokeWidth="2" strokeOpacity="0.45" />
        <circle cx="60" cy="36" r="18" stroke={color} strokeWidth="2" fill={color} fillOpacity="0.14" />
        <circle cx="92" cy="36" r="14" stroke={color} strokeWidth="2" strokeOpacity="0.45" />
        <circle cx="60" cy="36" r="5" fill={color} />
      </svg>
    );
  }
  if (index === 1) {
    // Live broadcast arcs
    return (
      <svg viewBox="0 0 120 72" fill="none" className="h-16 w-28" aria-hidden="true">
        <circle cx="60" cy="36" r="6" fill={color} />
        <circle cx="60" cy="36" r="16" stroke={color} strokeWidth="2" strokeOpacity="0.65" />
        <circle cx="60" cy="36" r="27" stroke={color} strokeWidth="1.5" strokeDasharray="4 5" strokeOpacity="0.45" />
        <circle cx="60" cy="36" r="34" stroke={color} strokeWidth="1" strokeOpacity="0.22" />
      </svg>
    );
  }
  if (index === 2) {
    // Stepping practice bars
    return (
      <svg viewBox="0 0 120 72" fill="none" className="h-16 w-28" aria-hidden="true">
        <rect x="14" y="42" width="18" height="20" rx="5" fill={color} fillOpacity="0.2" />
        <rect x="40" y="30" width="18" height="32" rx="5" fill={color} fillOpacity="0.4" />
        <rect x="66" y="18" width="18" height="44" rx="5" fill={color} fillOpacity="0.65" />
        <rect x="92" y="8" width="18" height="54" rx="5" fill="#FF7448" />
      </svg>
    );
  }
  // Interlocking project blocks
  return (
    <svg viewBox="0 0 120 72" fill="none" className="h-16 w-28" aria-hidden="true">
      <rect x="20" y="14" width="34" height="34" rx="8" stroke={color} strokeWidth="2" />
      <rect x="44" y="26" width="34" height="34" rx="8" fill={color} fillOpacity="0.2" stroke={color} strokeWidth="2" />
      <rect x="68" y="14" width="34" height="34" rx="8" stroke="#D3E1FF" strokeWidth="2" />
    </svg>
  );
}

export function AcademyPathSection() {
  const trackRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [displayDay, setDisplayDay] = useState(1);
  const [activeStage, setActiveStage] = useState(0);

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start start", "end end"],
  });

  // Smooth spring inertia for buttery scroll feel
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    mass: 0.4,
  });

  // Day counter & active stage
  useMotionValueEvent(smoothProgress, "change", (latest) => {
    const clamped = Math.max(0, Math.min(1, latest));
    const day = Math.max(
      1,
      Math.min(ACADEMY_DURATION_DAYS, Math.round(1 + clamped * (ACADEMY_DURATION_DAYS - 1)))
    );
    setDisplayDay(day);
    setActiveStage(Math.min(3, Math.floor(clamped * 3.99)));
  });

  // Smooth horizontal glide across the 4 stages
  const trackX = useTransform(smoothProgress, [0, 1], ["0%", "-64%"]);
  const lineScaleX = useTransform(smoothProgress, [0, 1], [0, 1]);
  const ringOffset = useTransform(smoothProgress, [0, 1], [157, 0]); // circumference ~157 for r=25
  const orbLeft = useTransform(smoothProgress, [0, 1], ["0%", "100%"]);

  // Static layout for reduced motion
  if (prefersReducedMotion) {
    return (
      <section
        id="the-45-day-line"
        aria-labelledby="academy-path-heading"
        className="scroll-mt-[92px] py-16 sm:py-20"
      >
        <div className="mx-auto w-full max-w-[1320px] px-4 sm:px-6">
          <div className="max-w-2xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#5468C4]">
              {ACADEMY_PATH_COPY.eyebrow}
            </p>
            <h2
              id="academy-path-heading"
              className="mt-2 font-sans text-[clamp(28px,3.6vw,42px)] font-medium leading-[1.1] tracking-[-0.03em] text-[#222222]"
            >
              {ACADEMY_PATH_COPY.heading}
            </h2>
          </div>

          <ol className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {ACADEMY_STAGES.map((stage, idx) => {
              const theme = CARD_THEMES[idx];
              return (
                <li
                  key={stage.number}
                  className={`flex flex-col justify-between rounded-[26px] border p-6 ${theme.bg} ${theme.border} ${theme.text}`}
                >
                  <div className="flex items-start justify-between">
                    <span
                      className={`rounded-full px-3 py-1 font-mono text-[11px] font-semibold ${theme.pill}`}
                    >
                      {stage.number}
                    </span>
                    <StageMotif index={idx} color={theme.motifColor} />
                  </div>
                  <div className="mt-6">
                    <h3 className="font-sans text-[22px] font-medium tracking-[-0.02em]">
                      {stage.title}
                    </h3>
                    <p className={`mt-2 text-[15px] leading-[1.55] ${theme.muted}`}>
                      {stage.description}
                    </p>
                  </div>
                </li>
              );
            })}
          </ol>

          <div className="mt-10 border-t border-[#E4DED7] pt-6">
            <p className="flex flex-wrap items-center gap-2 text-[16px] text-[#6B655F]">
              <span>{ACADEMY_PATH_COPY.endLinkPrefix}</span>
              <Link
                href={ACADEMY_PATH_COPY.endLinkHref}
                className="inline-flex min-h-[44px] items-center gap-1.5 font-medium text-[#5468C4] underline underline-offset-4 hover:text-[#39428F]"
              >
                <span>{ACADEMY_PATH_COPY.endLinkLabel}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      id="the-45-day-line"
      aria-labelledby="academy-path-heading"
      className="relative scroll-mt-[92px]"
    >
      {/* DESKTOP: Smooth Sticky Pinned Horizontal Journey */}
      <div ref={trackRef} className="relative hidden lg:block lg:h-[260vh]">
        <div className="sticky top-0 flex h-[100svh] flex-col justify-center overflow-hidden bg-[#FFF9F6] pt-16">
          {/* Subtle drifting color wash behind track */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-1/4 h-[360px] w-[360px] -translate-y-1/2 rounded-full bg-[#FF7448]/10 blur-[110px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 right-1/4 h-[360px] w-[360px] -translate-y-1/2 rounded-full bg-[#5468C4]/11 blur-[110px]"
          />

          <div className="relative z-10 mx-auto w-full max-w-[1320px] px-6">
            {/* Top header with live Day Counter Dial */}
            <div className="flex items-end justify-between gap-8">
              <div className="max-w-xl">
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#5468C4]">
                  {ACADEMY_PATH_COPY.eyebrow}
                </p>
                <h2
                  id="academy-path-heading"
                  className="mt-2 font-sans text-[clamp(32px,3.6vw,48px)] font-medium leading-[1.06] tracking-[-0.035em] text-[#222222]"
                >
                  {ACADEMY_PATH_COPY.heading}
                </h2>
              </div>

              {/* Animated Day Counter Dial */}
              <div className="flex items-center gap-4 rounded-full border border-[#E4DED7] bg-white/90 py-2.5 pr-6 pl-3 shadow-[0_14px_34px_-20px_rgba(34,34,34,0.18)] backdrop-blur-md">
                <div className="relative flex h-14 w-14 items-center justify-center">
                  <svg className="h-14 w-14 -rotate-90" viewBox="0 0 60 60" aria-hidden="true">
                    <circle
                      cx="30"
                      cy="30"
                      r="25"
                      fill="none"
                      stroke="#E4DED7"
                      strokeWidth="3.5"
                    />
                    <motion.circle
                      cx="30"
                      cy="30"
                      r="25"
                      fill="none"
                      stroke="url(#yaxora-dial-gradient)"
                      strokeWidth="3.5"
                      strokeLinecap="round"
                      strokeDasharray="157"
                      style={{ strokeDashoffset: ringOffset }}
                    />
                    <defs>
                      <linearGradient id="yaxora-dial-gradient" x1="0" y1="0" x2="1" y2="1">
                        <stop stopColor="#FF7448" />
                        <stop offset="1" stopColor="#5468C4" />
                      </linearGradient>
                    </defs>
                  </svg>
                  <span className="absolute font-mono text-[13px] font-semibold tabular-nums text-[#222222]">
                    {String(displayDay).padStart(2, "0")}
                  </span>
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#6B655F]">
                    Progress
                  </p>
                  <p className="font-sans text-[15px] font-semibold tabular-nums text-[#222222]">
                    Day {displayDay} of {ACADEMY_DURATION_DAYS}
                  </p>
                </div>
              </div>
            </div>

            {/* Sleek Horizontal Station Line */}
            <div className="relative mt-10 mb-9">
              <div className="relative h-[3px] w-full rounded-full bg-[#E4DED7]">
                <motion.div
                  style={{ scaleX: lineScaleX, transformOrigin: "left" }}
                  className="absolute inset-0 rounded-full bg-gradient-to-r from-[#FF7448] via-[#B4718B] to-[#5468C4]"
                />
                <motion.span
                  aria-hidden="true"
                  style={{ left: orbLeft }}
                  className="absolute top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white bg-[#222222] shadow-[0_0_0_5px_rgba(255,116,72,0.2)]"
                />
              </div>

              <div className="mt-3 flex justify-between font-mono text-[11px] uppercase tracking-[0.1em]">
                {ACADEMY_STAGES.map((s, i) => (
                  <span
                    key={s.number}
                    className={`transition-colors duration-200 ${
                      i <= activeStage
                        ? "font-semibold text-[#222222]"
                        : "text-[#6B655F]/65"
                    }`}
                  >
                    {s.number} · {s.title}
                  </span>
                ))}
              </div>
            </div>

            {/* Smoothly Gliding Stage Cards Track */}
            <div className="overflow-visible">
              <motion.ol
                style={{ x: trackX }}
                className="flex w-max gap-6 pr-24"
              >
                {ACADEMY_STAGES.map((stage, idx) => {
                  const theme = CARD_THEMES[idx];
                  const isActive = idx === activeStage;
                  return (
                    <motion.li
                      key={stage.number}
                      animate={{
                        scale: isActive ? 1 : 0.94,
                        opacity: isActive ? 1 : 0.62,
                        y: isActive ? -6 : 0,
                      }}
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      className={`flex h-[270px] w-[420px] shrink-0 flex-col justify-between rounded-[30px] border p-8 shadow-[0_24px_60px_-28px_rgba(34,34,34,0.2)] ${theme.bg} ${theme.border} ${theme.text}`}
                    >
                      <div className="flex items-start justify-between gap-4">
                        <span
                          className={`rounded-full px-3.5 py-1 font-mono text-[11.5px] font-semibold ${theme.pill}`}
                        >
                          Stage {stage.number}
                        </span>
                        <StageMotif index={idx} color={theme.motifColor} />
                      </div>

                      <div>
                        <h3 className="font-sans text-[28px] font-medium leading-[1.12] tracking-[-0.03em]">
                          {stage.title}
                        </h3>
                        <p className={`mt-2.5 text-[16px] leading-[1.55] ${theme.muted}`}>
                          {stage.description}
                        </p>
                      </div>
                    </motion.li>
                  );
                })}

                {/* Ending CTA Card on the track */}
                <li className="flex h-[270px] w-[360px] shrink-0 flex-col justify-between rounded-[30px] border border-dashed border-[#5468C4]/40 bg-[#F6F1EC]/70 p-8">
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#5468C4]">
                    Next step
                  </span>
                  <div>
                    <p className="font-sans text-[24px] font-medium leading-[1.18] tracking-[-0.025em] text-[#222222]">
                      {ACADEMY_PATH_COPY.endLinkPrefix}
                    </p>
                    <Link
                      href={ACADEMY_PATH_COPY.endLinkHref}
                      className="mt-4 inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#222222] px-5 py-2.5 text-[14px] font-medium text-white transition-colors hover:bg-[#FF7448]"
                    >
                      <span>{ACADEMY_PATH_COPY.endLinkLabel}</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </li>
              </motion.ol>
            </div>
          </div>
        </div>
      </div>

      {/* MOBILE & TABLET: Clean Vertical Card Stack */}
      <div className="py-14 sm:py-20 lg:hidden">
        <div className="mx-auto w-full max-w-[1320px] px-4 sm:px-6">
          <div className="max-w-xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#5468C4]">
              {ACADEMY_PATH_COPY.eyebrow}
            </p>
            <h2 className="mt-2 font-sans text-[clamp(28px,4vw,38px)] font-medium leading-[1.1] tracking-[-0.03em] text-[#222222]">
              {ACADEMY_PATH_COPY.heading}
            </h2>
          </div>

          <div className="relative mt-8">
            <div
              aria-hidden="true"
              className="absolute top-2 bottom-2 left-4 w-[2px] rounded-full bg-gradient-to-b from-[#FF7448] to-[#5468C4]"
            />
            <ol className="space-y-4">
              {ACADEMY_STAGES.map((stage, idx) => {
                const theme = CARD_THEMES[idx];
                return (
                  <motion.li
                    key={stage.number}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    className="relative pl-11"
                  >
                    <span className="absolute top-5 left-[9px] h-4 w-4 rounded-full border-2 border-white bg-[#222222]" />
                    <div
                      className={`rounded-[24px] border p-5 ${theme.bg} ${theme.border} ${theme.text}`}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <span
                          className={`rounded-full px-2.5 py-0.5 font-mono text-[10.5px] font-semibold ${theme.pill}`}
                        >
                          {stage.number}
                        </span>
                        <StageMotif index={idx} color={theme.motifColor} />
                      </div>
                      <h3 className="mt-3 font-sans text-[21px] font-medium tracking-[-0.02em]">
                        {stage.title}
                      </h3>
                      <p className={`mt-1.5 text-[14.5px] leading-[1.55] ${theme.muted}`}>
                        {stage.description}
                      </p>
                    </div>
                  </motion.li>
                );
              })}
            </ol>
          </div>

          <div className="mt-8 border-t border-[#E4DED7] pt-5">
            <p className="flex flex-wrap items-center gap-2 text-[15.5px] text-[#6B655F]">
              <span>{ACADEMY_PATH_COPY.endLinkPrefix}</span>
              <Link
                href={ACADEMY_PATH_COPY.endLinkHref}
                className="inline-flex min-h-[44px] items-center gap-1.5 font-medium text-[#5468C4] underline underline-offset-4"
              >
                <span>{ACADEMY_PATH_COPY.endLinkLabel}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
