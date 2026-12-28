"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, ChevronDown } from "lucide-react";
import {
  INTERNSHIP_FIELDS,
  INTERNSHIP_FIELDS_COPY,
  type FieldIconKey,
  type InternshipField,
} from "@/content/internshipFields";
import { cn } from "@/lib/utils";

function FieldGlyph({ iconKey }: { iconKey: FieldIconKey }) {
  const common = {
    viewBox: "0 0 24 24",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg",
    className: "h-5 w-5",
    "aria-hidden": true as const,
  };

  switch (iconKey) {
    case "full-stack":
      return (
        <svg {...common}>
          <rect x="3" y="3" width="18" height="5" rx="1.5" stroke="currentColor" strokeWidth="1.75" />
          <rect x="3" y="10" width="18" height="4" rx="1.5" stroke="currentColor" strokeWidth="1.75" />
          <path d="M5 17.5C5 16.67 8.13 16 12 16C15.87 16 19 16.67 19 17.5V19.5C19 20.33 15.87 21 12 21C8.13 21 5 20.33 5 19.5V17.5Z" stroke="currentColor" strokeWidth="1.75" />
        </svg>
      );
    case "web-dev":
      return (
        <svg {...common}>
          <rect x="2.5" y="4" width="14" height="11" rx="2" stroke="currentColor" strokeWidth="1.75" />
          <path d="M2.5 8H16.5" stroke="currentColor" strokeWidth="1.75" />
          <rect x="14.5" y="10" width="7" height="10" rx="1.75" fill="#39428F" stroke="currentColor" strokeWidth="1.75" />
          <path d="M17.5 17.5H18.5" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
        </svg>
      );
    case "data-science":
      return (
        <svg {...common}>
          <path d="M4 19.5H20" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
          <rect x="5.5" y="12" width="3" height="5" rx="1" stroke="currentColor" strokeWidth="1.75" />
          <rect x="10.5" y="8.5" width="3" height="8.5" rx="1" stroke="currentColor" strokeWidth="1.75" />
          <rect x="15.5" y="5" width="3" height="12" rx="1" stroke="currentColor" strokeWidth="1.75" />
          <circle cx="7" cy="7.5" r="1.25" fill="currentColor" />
          <path d="M7 7.5L12 5L17 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case "ai-ml":
      return (
        <svg {...common}>
          <circle cx="5.5" cy="7" r="2" stroke="currentColor" strokeWidth="1.75" />
          <circle cx="5.5" cy="17" r="2" stroke="currentColor" strokeWidth="1.75" />
          <circle cx="12" cy="12" r="2.25" stroke="currentColor" strokeWidth="1.75" />
          <circle cx="18.5" cy="7" r="2" stroke="currentColor" strokeWidth="1.75" />
          <circle cx="18.5" cy="17" r="2" stroke="currentColor" strokeWidth="1.75" />
          <path d="M7.3 8L10 10.4M7.3 16L10 13.6M14 10.4L16.7 8M14 13.6L16.7 16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case "agentic-ai":
      return (
        <svg {...common}>
          <path d="M12 3.5V6.5" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
          <circle cx="12" cy="12" r="4.5" stroke="currentColor" strokeWidth="1.75" />
          <path d="M12 10L13.5 12L12 14L10.5 12L12 10Z" fill="currentColor" />
          <path d="M4.5 12A7.5 7.5 0 0 1 12 4.5M19.5 12A7.5 7.5 0 0 1 12 19.5" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
          <path d="M18 9.5L19.5 12L21 9.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "cybersecurity":
      return (
        <svg {...common}>
          <path d="M12 3L19 6V11.5C19 16 15.9 19.5 12 21C8.1 19.5 5 16 5 11.5V6L12 3Z" stroke="currentColor" strokeWidth="1.75" strokeLinejoin="round" />
          <circle cx="12" cy="11" r="1.75" stroke="currentColor" strokeWidth="1.6" />
          <path d="M12 12.75V15.5" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
        </svg>
      );
    case "mobile-dev":
      return (
        <svg {...common}>
          <rect x="6.5" y="2.5" width="11" height="19" rx="2.5" stroke="currentColor" strokeWidth="1.75" />
          <path d="M10.5 5.5H13.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          <rect x="9" y="8.5" width="6" height="4" rx="1" stroke="currentColor" strokeWidth="1.5" />
          <path d="M9 15.5H15M9 18H12.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case "devops":
      return (
        <svg {...common}>
          <path d="M8.5 15.5C6.57 15.5 5 13.93 5 12C5 10.07 6.57 8.5 8.5 8.5C10.5 8.5 13.5 15.5 15.5 15.5C17.43 15.5 19 13.93 19 12C19 10.07 17.43 8.5 15.5 8.5C13.5 8.5 10.5 15.5 8.5 15.5Z" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
  }
}

function FieldIconBadge({
  field,
  size = "lg",
}: {
  field: InternshipField;
  size?: "sm" | "lg";
}) {
  const containerClass =
    size === "lg" ? "h-12 w-12" : "h-10 w-10";

  if (field.iconSrc) {
    return (
      <div
        className={cn(
          "flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#39428F]",
          containerClass
        )}
      >
        <Image
          src={field.iconSrc}
          alt=""
          width={48}
          height={48}
          className="h-6 w-6 object-contain"
        />
      </div>
    );
  }

  return (
    <div
      className={cn(
        "flex shrink-0 items-center justify-center rounded-full bg-[#39428F] text-white",
        containerClass
      )}
    >
      <FieldGlyph iconKey={field.iconKey} />
    </div>
  );
}

export function InternshipFieldsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isFinePointer, setIsFinePointer] = useState(false);
  const sectionRef = useRef<HTMLElement | null>(null);
  const hoverTimerRef = useRef<number | null>(null);
  const desktopButtonRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const mobileButtonRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "center center"],
  });
  const arrowPathLength = useTransform(scrollYProgress, [0.05, 0.65], [0, 1]);
  const arrowTipOpacity = useTransform(scrollYProgress, [0.55, 0.72], [0, 1]);
  const arrowTranslateY = useTransform(scrollYProgress, [0, 1], [16, -8]);
  const arrowTranslateX = useTransform(scrollYProgress, [0, 1], [-12, 8]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(pointer: fine)");
    const updatePointer = () => setIsFinePointer(mq.matches);
    updatePointer();
    mq.addEventListener("change", updatePointer);
    return () => {
      mq.removeEventListener("change", updatePointer);
      if (hoverTimerRef.current !== null) {
        window.clearTimeout(hoverTimerRef.current);
      }
    };
  }, []);

  const selectCard = (index: number) => {
    if (index === activeIndex) return;
    setActiveIndex(index);
  };

  const clearHoverTimer = () => {
    if (hoverTimerRef.current !== null) {
      window.clearTimeout(hoverTimerRef.current);
      hoverTimerRef.current = null;
    }
  };

  const handleDesktopMouseEnter = (index: number) => {
    if (!isFinePointer) return;
    clearHoverTimer();
    hoverTimerRef.current = window.setTimeout(() => {
      selectCard(index);
    }, 60);
  };

  const handleKeyNavigation = (
    event: React.KeyboardEvent<HTMLButtonElement>,
    index: number,
    refs: React.MutableRefObject<(HTMLButtonElement | null)[]>,
    orientation: "horizontal" | "vertical"
  ) => {
    const total = INTERNSHIP_FIELDS.length;
    const nextKey = orientation === "horizontal" ? "ArrowRight" : "ArrowDown";
    const prevKey = orientation === "horizontal" ? "ArrowLeft" : "ArrowUp";

    let targetIndex: number | null = null;
    if (event.key === nextKey) {
      targetIndex = (index + 1) % total;
    } else if (event.key === prevKey) {
      targetIndex = (index - 1 + total) % total;
    } else if (event.key === "Home") {
      targetIndex = 0;
    } else if (event.key === "End") {
      targetIndex = total - 1;
    }

    if (targetIndex !== null) {
      event.preventDefault();
      refs.current[targetIndex]?.focus();
    }
  };

  return (
    <section
      ref={sectionRef}
      id="internship-fields"
      aria-labelledby="internship-fields-heading"
      className="relative bg-[#FFF9F6] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto w-full max-w-[1320px] px-4 sm:px-6">
        {/* Section Header */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-xl">
            <p className="text-sm font-bold uppercase tracking-[0.14em] text-[#5468C4] sm:text-base">
              {INTERNSHIP_FIELDS_COPY.eyebrow}
            </p>
            <h2
              id="internship-fields-heading"
              className="mt-3 font-display text-[clamp(30px,4vw,46px)] font-medium leading-[1.1] tracking-[-0.03em] text-[#222222]"
            >
              {INTERNSHIP_FIELDS_COPY.headingPrefix}
              <span className="inline-block rounded-full bg-[#D3E1FF] px-4 py-0.5 text-[#222222]">
                {INTERNSHIP_FIELDS_COPY.headingPill}
              </span>
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-[1.6] text-[#6B655F] sm:text-lg">
              {INTERNSHIP_FIELDS_COPY.intro}
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-5 lg:gap-6">
            {/* Large artistic loop-de-loop arrow placed cleanly to the left of the CTA (zero overlap) */}
            <motion.svg
              aria-hidden="true"
              viewBox="0 0 420 200"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              style={
                prefersReducedMotion
                  ? undefined
                  : {
                      x: arrowTranslateX,
                      y: arrowTranslateY,
                    }
              }
              className="pointer-events-none -mt-20 hidden h-[165px] w-[340px] shrink-0 text-[#FF7448] lg:block xl:-mt-24 xl:h-[200px] xl:w-[420px]"
            >
              <motion.path
                d="M14 96 C78 36, 178 30, 194 90 C206 134, 134 146, 132 92 C128 24, 294 12, 386 146"
                stroke="currentColor"
                strokeWidth="3.4"
                strokeLinecap="round"
                style={
                  prefersReducedMotion
                    ? undefined
                    : { pathLength: arrowPathLength }
                }
              />
              <motion.path
                d="M362 140 L390 152 L388 121 L375 137 Z"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
                style={
                  prefersReducedMotion
                    ? undefined
                    : { opacity: arrowTipOpacity }
                }
              />
            </motion.svg>

            <Link
              href={INTERNSHIP_FIELDS_COPY.ctaHref}
              className="inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2 rounded-full bg-[#FF7448] px-7 py-3.5 text-[15px] font-medium leading-[1.2] text-white shadow-[0_12px_28px_-8px_rgba(255,116,72,0.55)] transition-all hover:bg-[#E85C30] hover:shadow-[0_14px_30px_-8px_rgba(232,92,48,0.6)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF7448]"
            >
              <span>{INTERNSHIP_FIELDS_COPY.ctaLabel}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* Desktop (>= 1024px): Horizontal Expanding Card Accordion */}
        <div
          className="mt-10 hidden h-[470px] gap-3 lg:flex"
          onMouseLeave={clearHoverTimer}
        >
          {INTERNSHIP_FIELDS.map((field, index) => {
            const isActive = index === activeIndex;
            const panelId = `desktop-field-panel-${field.slug}`;

            return (
              <div
                key={field.slug}
                onMouseEnter={() => handleDesktopMouseEnter(index)}
                style={{
                  flexGrow: isActive ? 1 : 0,
                  flexShrink: 0,
                  flexBasis: "72px",
                }}
                className={cn(
                  "relative flex h-full min-w-[72px] overflow-hidden rounded-[28px]",
                  !prefersReducedMotion &&
                  "transition-[flex-grow,background-color,border-color] duration-[680ms] ease-[cubic-bezier(0.22,1,0.36,1)]",
                  isActive
                    ? "border border-transparent bg-[#D3E1FF]"
                    : "border border-[#E4DED7] bg-white hover:border-[#5468C4]/40"
                )}
              >
                {/* Collapsed Header Button (only number + vertical name; fades out immediately when active) */}
                <button
                  ref={(el) => {
                    desktopButtonRefs.current[index] = el;
                  }}
                  type="button"
                  aria-expanded={isActive}
                  aria-controls={panelId}
                  onClick={() => selectCard(index)}
                  onFocus={() => selectCard(index)}
                  onKeyDown={(e) =>
                    handleKeyNavigation(e, index, desktopButtonRefs, "horizontal")
                  }
                  className={cn(
                    "relative z-10 flex h-full w-[72px] shrink-0 flex-col items-center justify-between px-3 py-6 text-left focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-[#39428F]",
                    isActive
                      ? "pointer-events-none opacity-0"
                      : "cursor-pointer opacity-100 transition-opacity duration-200"
                  )}
                >
                  <span className="font-mono text-base font-semibold text-[#5468C4] sm:text-lg">
                    {field.number}
                  </span>

                  <span
                    className="font-display text-base font-medium leading-none tracking-[-0.01em] text-[#222222]"
                    style={{
                      writingMode: "vertical-rl",
                      transform: "rotate(180deg)",
                    }}
                  >
                    {field.name}
                  </span>
                </button>

                {/* Active Card Panel: fixed width prevents text reflow; fast fade-in with minimal wait */}
                <div
                  id={panelId}
                  aria-hidden={!isActive}
                  inert={!isActive}
                  className={cn(
                    "absolute inset-y-0 left-0 flex w-[410px] flex-col justify-between p-8 pr-10 xl:w-[640px] xl:px-10 xl:pr-12",
                    !prefersReducedMotion && "transition-opacity duration-300",
                    isActive
                      ? "opacity-100 delay-150"
                      : "pointer-events-none opacity-0 delay-0"
                  )}
                >
                  {/* Top Row: Number top right */}
                  <div className="flex items-start justify-end">
                    <span className="font-mono text-base font-semibold text-[#39428F] sm:text-lg">
                      {field.number}
                    </span>
                  </div>

                  {/* Main Content: Icon, Name, Long Description, Focus Chips, CTA */}
                  <div className="min-w-[340px] max-w-[520px] pr-2">
                    <FieldIconBadge field={field} size="lg" />

                    <h3 className="mt-4 font-display text-[30px] font-medium leading-[1.14] tracking-[-0.025em] text-[#222222] xl:text-[32px]">
                      {field.name}
                    </h3>

                    <p className="mt-3 text-[16px] leading-[1.55] text-[#6B655F] xl:text-[17px]">
                      {field.description}
                    </p>

                    <ul
                      aria-label={`${field.name} focus areas`}
                      className="mt-4 flex flex-wrap gap-2"
                    >
                      {field.focusAreas.map((area) => (
                        <li
                          key={area}
                          className="rounded-full border border-[#E4DED7] bg-white px-3.5 py-1 text-[13px] font-medium leading-[1.3] text-[#222222]"
                        >
                          {area}
                        </li>
                      ))}
                    </ul>

                    <div className="mt-6">
                      <Link
                        href={`/internships/${field.slug}`}
                        tabIndex={isActive ? 0 : -1}
                        className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#FF7448] px-6 py-3 text-[15px] font-medium leading-[1.2] text-white shadow-[0_10px_24px_-8px_rgba(255,116,72,0.5)] transition-colors hover:bg-[#E85C30] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#222222]"
                      >
                        <span>Explore {field.name}</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Mobile (< 1024px): Vertical Accordion */}
        <div className="mt-8 space-y-3 lg:hidden">
          {INTERNSHIP_FIELDS.map((field, index) => {
            const isActive = index === activeIndex;
            const panelId = `mobile-field-panel-${field.slug}`;

            return (
              <div
                key={field.slug}
                className={cn(
                  "overflow-hidden rounded-[22px] border transition-colors duration-300",
                  isActive
                    ? "border-[#D3E1FF] bg-[#D3E1FF]"
                    : "border-[#E4DED7] bg-white"
                )}
              >
                <button
                  ref={(el) => {
                    mobileButtonRefs.current[index] = el;
                  }}
                  type="button"
                  aria-expanded={isActive}
                  aria-controls={panelId}
                  onClick={() => {
                    setActiveIndex(index);
                  }}
                  onKeyDown={(e) =>
                    handleKeyNavigation(e, index, mobileButtonRefs, "vertical")
                  }
                  className="flex min-h-[56px] w-full items-center justify-between gap-3 px-5 py-4 text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#39428F]"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="shrink-0 font-mono text-base font-semibold text-[#5468C4]">
                      {field.number}
                    </span>
                    <span className="truncate font-display text-lg font-medium tracking-[-0.02em] text-[#222222]">
                      {field.name}
                    </span>
                  </div>
                  <ChevronDown
                    className={cn(
                      "h-4 w-4 shrink-0 text-[#222222] transition-transform duration-300",
                      isActive && "rotate-180"
                    )}
                    aria-hidden="true"
                  />
                </button>

                <div
                  id={panelId}
                  aria-hidden={!isActive}
                  inert={!isActive}
                  className={cn(isActive ? "px-5 pb-5 pt-1" : "sr-only")}
                >
                  <div className="flex items-start gap-3.5">
                    <FieldIconBadge field={field} size="sm" />
                    <div className="min-w-0 flex-1">
                      <h3 className="font-display text-xl font-medium tracking-[-0.02em] text-[#222222]">
                        {field.name}
                      </h3>
                      <p className="mt-1.5 text-[15px] leading-[1.55] text-[#6B655F]">
                        {field.description}
                      </p>

                      <ul
                        aria-label={`${field.name} focus areas`}
                        className="mt-3 flex flex-wrap gap-1.5"
                      >
                        {field.focusAreas.map((area) => (
                          <li
                            key={area}
                            className="rounded-full border border-[#E4DED7] bg-white px-3 py-1 text-[13px] font-medium leading-[1.3] text-[#222222]"
                          >
                            {area}
                          </li>
                        ))}
                      </ul>

                      <div className="mt-4">
                        <Link
                          href={`/internships/${field.slug}`}
                          tabIndex={isActive ? 0 : -1}
                          className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#FF7448] px-5 py-2.5 text-sm font-medium text-white shadow-[0_8px_20px_-8px_rgba(255,116,72,0.5)] transition-colors hover:bg-[#E85C30] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#222222]"
                        >
                          <span>Explore {field.name}</span>
                          <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
