"use client";

import React, { useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { ArrowDown, ArrowRight } from "lucide-react";
import {
  ACADEMY_OPENING_COPY,
  ACADEMY_PREVIEW_CARDS,
  academyStatus,
  type AcademyPreviewCard,
} from "@/content/academyPreview";
import { cn } from "@/lib/utils";

// Pinned scroll tuning constants
const CARDS = 4;
const STEPS_PER_CARD = 5;
const STEP_PX = 100;
const HOLD_STEPS = 0;
const TOTAL_STEPS = CARDS * STEPS_PER_CARD; // 20

const FINAL_ROTATIONS = [-8, -2, 3, 8];
const FINAL_Y_OFFSETS = [18, 4, -4, 14];

function subscribeDesktop(callback: () => void) {
  if (typeof window === "undefined") return () => {};
  const mq = window.matchMedia("(min-width: 768px)");
  mq.addEventListener("change", callback);
  return () => mq.removeEventListener("change", callback);
}

function getDesktopSnapshot() {
  if (typeof window === "undefined") return true;
  return window.matchMedia("(min-width: 768px)").matches;
}

function StageCrossMarks() {
  const positions = [
    "top-5 left-5 sm:top-7 sm:left-7",
    "top-5 left-1/2 -translate-x-1/2 sm:top-7",
    "top-5 right-5 sm:top-7 sm:right-7",
    "top-1/2 left-5 -translate-y-1/2 sm:left-7",
    "top-1/2 right-5 -translate-y-1/2 sm:right-7",
    "bottom-5 left-5 sm:bottom-7 sm:left-7",
    "bottom-5 left-1/2 -translate-x-1/2 sm:bottom-7",
    "bottom-5 right-5 sm:bottom-7 sm:right-7",
  ];

  return (
    <div className="pointer-events-none absolute inset-0" aria-hidden="true">
      {positions.map((pos, idx) => (
        <span
          key={idx}
          className={cn(
            "absolute flex h-[14px] w-[14px] items-center justify-center text-[#FF7448]",
            pos
          )}
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 14 14"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M7 1V13M1 7H13"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
            />
          </svg>
        </span>
      ))}
    </div>
  );
}

function CardInner({
  card,
  ctaText,
  interactive,
  showCta,
}: {
  card: AcademyPreviewCard;
  ctaText: string;
  interactive: boolean;
  showCta: boolean;
}) {
  const Icon = card.icon;
  return (
    <div className="flex h-full flex-col justify-between p-6 sm:p-7">
      <div
        className={cn(
          "flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border",
          card.iconBorderClass
        )}
      >
        <Icon className="h-6 w-6" aria-hidden="true" />
      </div>

      <div className="flex-1" />

      <div>
        <h3 className="font-display text-[24px] font-medium leading-[1.18] tracking-[-0.02em] sm:text-[27px]">
          {card.title}
        </h3>
        <p className={cn("mt-3 text-[16px] leading-[1.55] sm:text-[17px]", card.mutedTextClass)}>
          {card.description}
        </p>
        {showCta && (
          <div className="mt-5">
            <Link
              href={academyStatus === "live" ? `/academy?interest=${card.key}` : "/academy?join=1"}
              tabIndex={interactive ? 0 : -1}
              className={cn(
                "inline-flex min-h-[44px] items-center gap-2 rounded-full px-5 py-2.5 text-[15px] font-medium leading-[1.2] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2",
                card.ctaClass
              )}
            >
              <span>{ctaText}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}

function DesktopFanCard({
  card,
  index,
  steps,
  isSettled,
  fanComplete,
  isLifted,
  onLift,
  onRelease,
  ctaText,
  showCta,
  staticMode,
}: {
  card: AcademyPreviewCard;
  index: number;
  steps: MotionValue<number>;
  isSettled: boolean;
  fanComplete: boolean;
  isLifted: boolean;
  onLift: () => void;
  onRelease: () => void;
  ctaText: string;
  showCta: boolean;
  staticMode: boolean;
}) {
  const startStep = STEPS_PER_CARD * index;
  const endStep = STEPS_PER_CARD * (index + 1);
  const finalRot = FINAL_ROTATIONS[index];
  const finalY = FINAL_Y_OFFSETS[index];

  // Continuous, reversible transforms driven by scroll steps
  const rawProgress = useTransform(steps, [startStep, endStep], [0, 1]);
  const easedProgress = useTransform(rawProgress, (p) => {
    const clamped = Math.min(1, Math.max(0, p));
    return 1 - Math.pow(1 - clamped, 3);
  });

  const yOffset = useTransform(easedProgress, (p) => {
    const entry = (1 - p) * 900 + p * finalY;
    return entry;
  });
  const rotOffset = useTransform(easedProgress, (p) => {
    return (1 - p) * (finalRot + 8) + p * finalRot;
  });
  const cardOpacity = useTransform(
    steps,
    [startStep, startStep + STEPS_PER_CARD * 0.15],
    [0, 1]
  );

  // Horizontal offset from center of the 4-card fan: -1.5, -0.5, +0.5, +1.5 slots
  const slotOffset = index - 1.5;

  return (
    <motion.li
      onMouseEnter={() => {
        if (fanComplete) onLift();
      }}
      onMouseLeave={() => {
        if (fanComplete) onRelease();
      }}
      onFocusCapture={() => {
        if (fanComplete) onLift();
      }}
      onBlurCapture={() => {
        if (fanComplete) onRelease();
      }}
      inert={!staticMode && !isSettled}
      style={
        staticMode
          ? {
              left: "50%",
              marginLeft: `calc(${slotOffset} * clamp(92px, 9.2vw, 132px) - clamp(260px, 24vw, 350px) / 2)`,
              y: isLifted ? finalY - 12 : finalY,
              rotate: isLifted ? finalRot - 3 : finalRot,
              zIndex: isLifted ? 60 : (index + 1) * 10,
            }
          : {
              left: "50%",
              marginLeft: `calc(${slotOffset} * clamp(92px, 9.2vw, 132px) - clamp(260px, 24vw, 350px) / 2)`,
              y: yOffset,
              rotate: rotOffset,
              opacity: cardOpacity,
              zIndex: isLifted ? 60 : (index + 1) * 10,
            }
      }
      className={cn(
        "absolute top-1/2 -mt-[calc(clamp(380px,35vw,485px)/2)] h-[clamp(380px,35vw,485px)] w-[clamp(260px,24vw,350px)]"
      )}
    >
      <div
        className={cn(
          "h-full w-full rounded-[24px] shadow-[0_24px_56px_-16px_rgba(34,34,34,0.22)] transition-transform duration-200 ease-out",
          isLifted && "-translate-y-3 -rotate-3",
          card.bgClass,
          card.textClass
        )}
      >
        <CardInner
          card={card}
          ctaText={ctaText}
          interactive={staticMode || isSettled}
          showCta={showCta}
        />
      </div>
    </motion.li>
  );
}

export function AcademyPreviewSection() {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const isDesktop = useSyncExternalStore(
    subscribeDesktop,
    getDesktopSnapshot,
    () => true
  );

  const [settledCount, setSettledCount] = useState(0);
  const [liftedIndex, setLiftedIndex] = useState<number | null>(null);

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start start", "end end"],
  });

  const steps = useTransform(
    scrollYProgress,
    [0, 1],
    [0, TOTAL_STEPS + HOLD_STEPS]
  );

  const openingOpacity = useTransform(steps, [0.5, 5], [1, 0]);
  const openingY = useTransform(steps, [0.5, 5], [0, -40]);
  const hintOpacity = useTransform(steps, [0, 1], [1, 0]);

  useMotionValueEvent(steps, "change", (latest) => {
    const nextSettled = Math.floor(latest / STEPS_PER_CARD);
    if (nextSettled !== settledCount) {
      setSettledCount(nextSettled);
      if (nextSettled < CARDS) {
        setLiftedIndex(null);
      }
    }
  });

  const badgeText =
    academyStatus === "live"
      ? ACADEMY_OPENING_COPY.badgeLive
      : ACADEMY_OPENING_COPY.badgeSoon;

  const trackHeight = `calc(${(TOTAL_STEPS + HOLD_STEPS) * STEP_PX}px + 100svh)`;
  const fanComplete = Boolean(prefersReducedMotion) || settledCount >= CARDS;

  // Mobile (< 768px) layout: no pinning, no rotation, vertical stack
  if (!isDesktop) {
    return (
      <section
        id="academy"
        aria-labelledby="academy-preview-heading"
        className="bg-yaxora-grid relative py-16 sm:py-20"
      >
        <div className="mx-auto w-full max-w-[1320px] px-4 sm:px-6">
          <div className="max-w-xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#FF9B78]/50 bg-[#FFE4D8] px-3.5 py-1 text-xs font-medium text-[#E85C30] shadow-xs">
              <span className="h-1.5 w-1.5 rounded-full bg-[#FF7448]" aria-hidden="true" />
              <span>{badgeText}</span>
            </span>
            <p className="mt-4 text-sm font-bold uppercase tracking-[0.14em] text-[#5468C4]">
              {ACADEMY_OPENING_COPY.eyebrow}
            </p>
            <h2
              id="academy-preview-heading"
              className="mt-3 font-display text-[clamp(30px,4vw,46px)] font-medium leading-[1.1] tracking-[-0.03em] text-[#222222]"
            >
              {ACADEMY_OPENING_COPY.heading}
            </h2>
            <p className="mt-4 text-base leading-[1.6] text-[#6B655F]">
              {ACADEMY_OPENING_COPY.subtext}
            </p>
          </div>

          <ol className="mt-8 space-y-4">
            {ACADEMY_PREVIEW_CARDS.map((card, index) => {
              const ctaText =
                academyStatus === "live" ? card.liveCta : card.soonCta;
              const isLast = index === ACADEMY_PREVIEW_CARDS.length - 1;
              return (
                <motion.li
                  key={card.key}
                  initial={
                    prefersReducedMotion ? false : { opacity: 0, y: 20 }
                  }
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={
                    prefersReducedMotion
                      ? { duration: 0 }
                      : { duration: 0.45, ease: [0.22, 1, 0.36, 1] }
                  }
                  className={cn(
                    "w-full rounded-[24px] shadow-[0_16px_40px_-14px_rgba(34,34,34,0.14)]",
                    card.bgClass,
                    card.textClass
                  )}
                >
                  <CardInner
                    card={card}
                    ctaText={ctaText}
                    interactive={true}
                    showCta={isLast}
                  />
                </motion.li>
              );
            })}
          </ol>
        </div>
      </section>
    );
  }

  // Desktop (>= 768px) with prefers-reduced-motion: static fan immediately
  if (prefersReducedMotion) {
    return (
      <section
        id="academy"
        aria-labelledby="academy-preview-heading"
        className="bg-yaxora-grid relative flex min-h-[100svh] items-center overflow-hidden py-16"
      >
        <StageCrossMarks />
        <div className="relative mx-auto w-full max-w-[1320px] px-4 sm:px-6">
          <div className="mb-8 max-w-2xl">
            <p className="text-sm font-bold uppercase tracking-[0.14em] text-[#5468C4]">
              {ACADEMY_OPENING_COPY.eyebrow} · {badgeText}
            </p>
            <h2
              id="academy-preview-heading"
              className="mt-3 font-display text-[clamp(30px,4vw,46px)] font-medium leading-[1.1] tracking-[-0.03em] text-[#222222]"
            >
              {ACADEMY_OPENING_COPY.heading}
            </h2>
            <p className="mt-3 text-base leading-[1.6] text-[#6B655F]">
              {ACADEMY_OPENING_COPY.subtext}
            </p>
          </div>

          <div className="relative mx-auto h-[520px] max-w-[1200px]">
            <ol className="relative h-full w-full">
              {ACADEMY_PREVIEW_CARDS.map((card, index) => (
                <DesktopFanCard
                  key={card.key}
                  card={card}
                  index={index}
                  steps={steps}
                  isSettled={true}
                  fanComplete={true}
                  isLifted={liftedIndex === index}
                  onLift={() => setLiftedIndex(index)}
                  onRelease={() => setLiftedIndex(null)}
                  ctaText={
                    academyStatus === "live" ? card.liveCta : card.soonCta
                  }
                  showCta={index === ACADEMY_PREVIEW_CARDS.length - 1}
                  staticMode={true}
                />
              ))}
            </ol>
          </div>
        </div>
      </section>
    );
  }

  // Desktop (>= 768px) Pinned Scroll Sequence
  return (
    <section
      id="academy"
      aria-labelledby="academy-preview-heading"
      className="relative"
    >
      <div ref={trackRef} style={{ height: trackHeight }} className="relative">
        <div className="bg-yaxora-grid sticky top-0 h-[100svh] w-full overflow-hidden">
          <StageCrossMarks />

          {/* Opening Screen (centered, fades out across steps 0.5 to 5) */}
          <motion.div
            style={{ opacity: openingOpacity, y: openingY }}
            className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center px-6"
          >
            <div className="mx-auto max-w-2xl text-center">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#FF9B78]/50 bg-[#FFE4D8] px-4 py-1.5 text-xs font-medium text-[#E85C30] shadow-[0_4px_14px_-6px_rgba(255,116,72,0.22)] sm:text-[13px]">
                <span className="h-2 w-2 rounded-full bg-[#FF7448]" aria-hidden="true" />
                <span>{badgeText}</span>
              </span>
              <p className="mt-5 text-sm font-bold uppercase tracking-[0.14em] text-[#5468C4] sm:text-base">
                {ACADEMY_OPENING_COPY.eyebrow}
              </p>
              <h2
                id="academy-preview-heading"
                className="mt-3 font-display text-[clamp(30px,4vw,46px)] font-medium leading-[1.1] tracking-[-0.03em] text-[#222222]"
              >
                {ACADEMY_OPENING_COPY.heading}
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-base leading-[1.6] text-[#6B655F] sm:text-lg">
                {ACADEMY_OPENING_COPY.subtext}
              </p>

              <motion.div
                style={{ opacity: hintOpacity }}
                className="mt-8 inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.12em] text-[#6B655F]"
              >
                <span>{ACADEMY_OPENING_COPY.hint}</span>
                <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
              </motion.div>
            </div>
          </motion.div>

          {/* Fanned Cards Stage (centered in max-w-[1200px]) */}
          <div className="relative z-20 mx-auto h-full w-full max-w-[1200px] px-4 sm:px-6">
            <ol className="relative h-full w-full">
              {ACADEMY_PREVIEW_CARDS.map((card, index) => {
                const isSettled = settledCount >= index + 1;
                return (
                  <DesktopFanCard
                    key={card.key}
                    card={card}
                    index={index}
                    steps={steps}
                    isSettled={isSettled}
                    fanComplete={fanComplete}
                    isLifted={liftedIndex === index}
                    onLift={() => setLiftedIndex(index)}
                    onRelease={() => setLiftedIndex(null)}
                    ctaText={
                      academyStatus === "live" ? card.liveCta : card.soonCta
                    }
                    showCta={index === ACADEMY_PREVIEW_CARDS.length - 1}
                    staticMode={false}
                  />
                );
              })}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
