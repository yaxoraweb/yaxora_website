"use client";

import React, { useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  HOW_IT_WORKS_STEPS,
  type HowItWorksDiagramKey,
  type HowItWorksStep,
} from "@/content/howItWorks";
import { HOW_IT_WORKS_COPY } from "@/content/internshipsPage";

function StepDiagram({
  diagramKey,
  strokeColor,
}: {
  diagramKey: HowItWorksDiagramKey;
  strokeColor: string;
}) {
  const muted =
    strokeColor === "#FFFFFF"
      ? "rgba(255,255,255,0.35)"
      : "rgba(34,34,34,0.28)";
  const fillSoft =
    strokeColor === "#FFFFFF"
      ? "rgba(255,255,255,0.14)"
      : "rgba(34,34,34,0.07)";

  switch (diagramKey) {
    case "explore":
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 180 120"
          fill="none"
          className="h-28 w-full"
        >
          {/* Browser/catalog grid */}
          <rect
            x="14"
            y="14"
            width="68"
            height="42"
            rx="8"
            fill={fillSoft}
            stroke={strokeColor}
            strokeWidth="1.6"
          />
          <rect
            x="92"
            y="14"
            width="68"
            height="42"
            rx="8"
            stroke={muted}
            strokeWidth="1.4"
            strokeDasharray="4 3"
          />
          <rect
            x="14"
            y="66"
            width="68"
            height="40"
            rx="8"
            stroke={muted}
            strokeWidth="1.4"
          />
          <rect
            x="92"
            y="66"
            width="68"
            height="40"
            rx="8"
            fill={fillSoft}
            stroke={strokeColor}
            strokeWidth="1.6"
          />
          {/* Lines inside selected card */}
          <line
            x1="24"
            y1="28"
            x2="58"
            y2="28"
            stroke={strokeColor}
            strokeWidth="2"
            strokeLinecap="round"
          />
          <line
            x1="24"
            y1="38"
            x2="48"
            y2="38"
            stroke={muted}
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          {/* Arrow connecting selection */}
          <path
            d="M72 46 C86 58, 92 60, 102 74"
            stroke={strokeColor}
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path
            d="M96 74 L103 75 L103 68"
            stroke={strokeColor}
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Duration pill */}
          <line
            x1="104"
            y1="86"
            x2="146"
            y2="86"
            stroke={strokeColor}
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      );

    case "build":
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 180 120"
          fill="none"
          className="h-28 w-full"
        >
          {/* Terminal / editor frame */}
          <rect
            x="16"
            y="12"
            width="148"
            height="96"
            rx="12"
            fill={fillSoft}
            stroke={strokeColor}
            strokeWidth="1.6"
          />
          <line x1="16" y1="32" x2="164" y2="32" stroke={muted} strokeWidth="1.4" />
          <circle cx="28" cy="22" r="2.5" fill={strokeColor} />
          <circle cx="38" cy="22" r="2.5" fill={muted} />
          <circle cx="48" cy="22" r="2.5" fill={muted} />
          {/* Code lines */}
          <path
            d="M32 50 L26 56 L32 62"
            stroke={strokeColor}
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M44 50 L50 56 L44 62"
            stroke={strokeColor}
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <line
            x1="60"
            y1="56"
            x2="132"
            y2="56"
            stroke={strokeColor}
            strokeWidth="2"
            strokeLinecap="round"
          />
          <line
            x1="32"
            y1="74"
            x2="112"
            y2="74"
            stroke={muted}
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <line
            x1="32"
            y1="88"
            x2="92"
            y2="88"
            stroke={strokeColor}
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      );

    case "submit":
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 180 120"
          fill="none"
          className="h-28 w-full"
        >
          {/* Git branch & push diagram */}
          <line
            x1="44"
            y1="20"
            x2="44"
            y2="100"
            stroke={strokeColor}
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M44 76 C44 54, 96 54, 96 36"
            stroke={strokeColor}
            strokeWidth="2"
            strokeLinecap="round"
          />
          <circle
            cx="44"
            cy="26"
            r="6"
            fill={fillSoft}
            stroke={strokeColor}
            strokeWidth="1.8"
          />
          <circle
            cx="44"
            cy="88"
            r="6"
            fill={fillSoft}
            stroke={strokeColor}
            strokeWidth="1.8"
          />
          <circle
            cx="96"
            cy="32"
            r="6"
            fill={strokeColor}
          />
          {/* Public repo card */}
          <rect
            x="114"
            y="20"
            width="50"
            height="36"
            rx="8"
            fill={fillSoft}
            stroke={strokeColor}
            strokeWidth="1.6"
          />
          <path
            d="M139 46 L139 30 M133 35 L139 29 L145 35"
            stroke={strokeColor}
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <line
            x1="114"
            y1="72"
            x2="160"
            y2="72"
            stroke={muted}
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <line
            x1="114"
            y1="84"
            x2="146"
            y2="84"
            stroke={muted}
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      );

    case "assess":
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 180 120"
          fill="none"
          className="h-28 w-full"
        >
          {/* Requirement checklist + feedback loop */}
          <rect
            x="22"
            y="14"
            width="104"
            height="92"
            rx="12"
            fill={fillSoft}
            stroke={strokeColor}
            strokeWidth="1.6"
          />
          {/* Row 1 */}
          <path
            d="M36 38 L41 43 L50 33"
            stroke={strokeColor}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <line
            x1="58"
            y1="38"
            x2="108"
            y2="38"
            stroke={strokeColor}
            strokeWidth="2"
            strokeLinecap="round"
          />
          {/* Row 2 */}
          <path
            d="M36 60 L41 65 L50 55"
            stroke={strokeColor}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <line
            x1="58"
            y1="60"
            x2="102"
            y2="60"
            stroke={strokeColor}
            strokeWidth="2"
            strokeLinecap="round"
          />
          {/* Row 3 */}
          <circle cx="43" cy="82" r="5" stroke={muted} strokeWidth="1.8" />
          <line
            x1="58"
            y1="82"
            x2="96"
            y2="82"
            stroke={muted}
            strokeWidth="2"
            strokeLinecap="round"
          />
          {/* Resubmit feedback arc */}
          <path
            d="M136 36 C158 36, 158 84, 136 84"
            stroke={strokeColor}
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeDasharray="4 3"
          />
          <path
            d="M140 79 L134 84 L140 89"
            stroke={strokeColor}
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case "certify":
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 180 120"
          fill="none"
          className="h-28 w-full"
        >
          {/* Certificate frame */}
          <rect
            x="20"
            y="18"
            width="140"
            height="84"
            rx="12"
            fill={fillSoft}
            stroke={strokeColor}
            strokeWidth="1.6"
          />
          <line
            x1="36"
            y1="40"
            x2="98"
            y2="40"
            stroke={strokeColor}
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <line
            x1="36"
            y1="54"
            x2="86"
            y2="54"
            stroke={muted}
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <line
            x1="36"
            y1="78"
            x2="74"
            y2="78"
            stroke={strokeColor}
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          {/* Verification seal */}
          <circle
            cx="128"
            cy="58"
            r="16"
            fill={fillSoft}
            stroke={strokeColor}
            strokeWidth="1.8"
          />
          <path
            d="M121 58 L126 63 L136 53"
            stroke={strokeColor}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M121 73 L118 90 L128 84 L138 90 L135 73"
            stroke={strokeColor}
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        </svg>
      );
  }
}

export function HowItWorksSection() {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  function handleKeyDown(
    e: React.KeyboardEvent<HTMLDivElement>,
    idx: number
  ) {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      const next = (idx + 1) % HOW_IT_WORKS_STEPS.length;
      cardRefs.current[next]?.focus();
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      const prev =
        (idx - 1 + HOW_IT_WORKS_STEPS.length) % HOW_IT_WORKS_STEPS.length;
      cardRefs.current[prev]?.focus();
    } else if (e.key === "Escape") {
      setActiveIndex(null);
      e.currentTarget.blur();
    }
  }

  return (
    <section
      id="howitworks"
      aria-labelledby="howitworks-heading"
      className="scroll-mt-[92px] bg-[#FFF9F6] py-8 lg:py-12"
    >
      <div className="mx-auto w-full max-w-[1320px] px-4 sm:px-6">
        {/* Inset Periwinkle Highlight container */}
        <div className="relative overflow-hidden rounded-[32px] border border-[#5468C4]/25 bg-[#D3E1FF] px-6 py-10 sm:px-10 sm:py-12 lg:px-12 lg:py-14">
          {/* Header row — full width */}
          <div className="relative z-10">
            <p className="text-sm font-bold uppercase tracking-[0.14em] text-[#39428F] sm:text-base">
              {HOW_IT_WORKS_COPY.eyebrow}
            </p>
            <h2
              id="howitworks-heading"
              className="mt-2 w-full font-sans text-[clamp(32px,4.2vw,52px)] font-semibold leading-[1.06] tracking-[-0.03em] text-[#222222]"
            >
              {HOW_IT_WORKS_COPY.heading}
            </h2>
          </div>

          {/* Desktop & Tablet (>=768px): 5 Fanned Overlapping Cards */}
          <div className="relative z-10 mt-10 hidden items-stretch justify-center pt-6 pb-4 md:flex">
            {HOW_IT_WORKS_STEPS.map((step: HowItWorksStep, idx: number) => {
              const isActive = activeIndex === idx;
              const isDimmed = activeIndex !== null && activeIndex !== idx;

              return (
                <motion.div
                  key={step.number}
                  ref={(el) => {
                    cardRefs.current[idx] = el;
                  }}
                  tabIndex={0}
                  role="group"
                  aria-label={`${step.stepLabel}: ${step.title}`}
                  aria-expanded={isActive}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onMouseLeave={() => setActiveIndex(null)}
                  onFocus={() => setActiveIndex(idx)}
                  onBlur={() => setActiveIndex(null)}
                  onKeyDown={(e) => handleKeyDown(e, idx)}
                  initial={false}
                  animate={
                    prefersReducedMotion
                      ? {
                          rotate: isActive ? 0 : step.restAngle,
                          y: isActive ? -14 : step.restY,
                          scale: isActive ? 1.04 : 1,
                          opacity: isDimmed ? 0.85 : 1,
                        }
                      : {
                          rotate: isActive ? 0 : step.restAngle,
                          y: isActive ? -22 : step.restY,
                          scale: isActive ? 1.06 : 1,
                          opacity: isDimmed ? 0.84 : 1,
                        }
                  }
                  transition={
                    prefersReducedMotion
                      ? { duration: 0 }
                      : {
                          duration: 0.45,
                          ease: [0.22, 1, 0.36, 1],
                        }
                  }
                  style={{
                    backgroundColor: step.bgColor,
                    color: step.textColor,
                    zIndex: isActive ? 40 : 10 + idx,
                  }}
                  className={`relative flex min-h-[370px] w-[22%] min-w-[205px] max-w-[255px] cursor-pointer flex-col justify-between rounded-[24px] p-6 shadow-[0_14px_34px_rgba(34,34,34,0.12)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#222222] ${
                    idx > 0 ? "-ml-5 lg:-ml-4" : ""
                  } ${isActive ? "shadow-[0_26px_54px_rgba(34,34,34,0.22)]" : ""}`}
                >
                  {/* Top: Step # label */}
                  <p className="text-center font-mono text-[13px] font-medium tracking-[0.06em]">
                    {step.stepLabel}
                  </p>

                  {/* Middle: Custom diagram */}
                  <div className="my-3 flex items-center justify-center">
                    <StepDiagram
                      diagramKey={step.diagramKey}
                      strokeColor={step.textColor}
                    />
                  </div>

                  {/* Bottom: Title + smooth reveal description */}
                  <div>
                    <h3 className="font-sans text-[21px] font-semibold leading-[1.18] tracking-[-0.02em]">
                      {step.title}
                    </h3>
                    <div
                      style={{
                        display: "grid",
                        gridTemplateRows: isActive ? "1fr" : "0fr",
                        transition: prefersReducedMotion
                          ? "none"
                          : "grid-template-rows 380ms cubic-bezier(0.22, 1, 0.36, 1)",
                      }}
                    >
                      <div className="overflow-hidden">
                        <p
                          className={`pt-2.5 text-[14px] leading-[1.5] transition-opacity duration-300 ${
                            isActive ? "opacity-100" : "opacity-0"
                          } ${
                            step.textColor === "#FFFFFF"
                              ? "text-white/90"
                              : "text-[#222222]/85"
                          }`}
                        >
                          {step.text}
                        </p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Mobile (<768px): Clean 5-card vertical stack with diagrams & descriptions */}
          <div className="relative z-10 mt-8 grid grid-cols-1 gap-4 md:hidden">
            {HOW_IT_WORKS_STEPS.map((step: HowItWorksStep, idx: number) => (
              <motion.div
                key={step.number}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={
                  prefersReducedMotion
                    ? { duration: 0 }
                    : { duration: 0.45, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }
                }
                style={{
                  backgroundColor: step.bgColor,
                  color: step.textColor,
                }}
                className="rounded-[22px] p-6 shadow-[0_8px_22px_rgba(34,34,34,0.08)]"
              >
                <p className="font-mono text-[12px] font-medium tracking-[0.06em]">
                  {step.stepLabel}
                </p>
                <div className="my-3">
                  <StepDiagram
                    diagramKey={step.diagramKey}
                    strokeColor={step.textColor}
                  />
                </div>
                <h3 className="font-sans text-[21px] font-semibold leading-[1.2] tracking-[-0.02em]">
                  {step.title}
                </h3>
                <p
                  className={`mt-2 text-[14px] leading-[1.55] ${
                    step.textColor === "#FFFFFF"
                      ? "text-white/90"
                      : "text-[#222222]/85"
                  }`}
                >
                  {step.text}
                </p>
              </motion.div>
            ))}
          </div>

          <div className="relative z-10 mt-8 flex flex-col items-center gap-2 text-center">
            <p className="hidden font-mono text-[11px] uppercase tracking-[0.14em] text-[#39428F] md:block">
              Hover or focus any step to view details
            </p>
            <p className="font-sans text-[15px] font-medium text-[#222222] sm:text-[16px]">
              {HOW_IT_WORKS_COPY.closingNote}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
