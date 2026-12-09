"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ChevronDown } from "lucide-react";
import {
  INTERNSHIP_FIELDS,
  INTERNSHIP_FIELDS_COPY,
} from "@/content/internshipFields";
import { cn } from "@/lib/utils";

export function InternshipFieldsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isFinePointer, setIsFinePointer] = useState(false);
  const hoverTimerRef = useRef<number | null>(null);
  const desktopButtonRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const mobileButtonRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const prefersReducedMotion = useReducedMotion();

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
      setActiveIndex(index);
    }, 120);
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
      id="internship-fields"
      aria-labelledby="internship-fields-heading"
      className="relative bg-[#FFF9F6] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto w-full max-w-[1200px] px-4 sm:px-6">
        {/* Section Header */}
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#5468C4] sm:text-sm">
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
          <p className="mt-4 text-base leading-[1.6] text-[#6B655F] sm:text-lg">
            {INTERNSHIP_FIELDS_COPY.intro}
          </p>
        </div>

        {/* Desktop (>= 1024px): Horizontal Expanding Card Accordion */}
        <div
          className="mt-10 hidden h-[440px] gap-3 lg:flex"
          onMouseLeave={clearHoverTimer}
        >
          {INTERNSHIP_FIELDS.map((field, index) => {
            const isActive = index === activeIndex;
            const Icon = field.icon;
            const panelId = `desktop-field-panel-${field.slug}`;

            return (
              <div
                key={field.slug}
                onMouseEnter={() => handleDesktopMouseEnter(index)}
                className={cn(
                  "relative flex h-full min-w-0 overflow-hidden rounded-[28px]",
                  !prefersReducedMotion &&
                    "transition-[flex-grow,flex-basis,width,background-color,border-color] duration-[450ms] ease-[cubic-bezier(0.22,1,0.36,1)]",
                  isActive
                    ? "flex-1 bg-[#D3E1FF]"
                    : "w-[72px] shrink-0 border border-[#E4DED7] bg-white hover:border-[#5468C4]/40"
                )}
              >
                {/* Collapsed Header Button (visible & interactive when collapsed; keeps accessible trigger on card) */}
                <button
                  ref={(el) => {
                    desktopButtonRefs.current[index] = el;
                  }}
                  type="button"
                  aria-expanded={isActive}
                  aria-controls={panelId}
                  onClick={() => setActiveIndex(index)}
                  onFocus={() => setActiveIndex(index)}
                  onKeyDown={(e) =>
                    handleKeyNavigation(e, index, desktopButtonRefs, "horizontal")
                  }
                  className={cn(
                    "relative z-10 flex h-full w-full flex-col items-center justify-between px-3 py-6 text-left focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-[#39428F]",
                    isActive ? "sr-only" : "cursor-pointer"
                  )}
                >
                  <span className="font-mono text-xs font-medium text-[#6B655F]">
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

                {/* Active Card Panel (always in DOM for SEO crawlability; inert when collapsed) */}
                <div
                  id={panelId}
                  aria-hidden={!isActive}
                  inert={!isActive}
                  className={cn(
                    "flex h-full w-full flex-col justify-between p-8",
                    isActive
                      ? "relative opacity-100"
                      : "pointer-events-none absolute inset-0 opacity-0"
                  )}
                >
                  <motion.div
                    key={isActive ? `active-${field.slug}` : `inactive-${field.slug}`}
                    initial={
                      prefersReducedMotion || !isActive
                        ? false
                        : { opacity: 0, x: 12 }
                    }
                    animate={{ opacity: isActive ? 1 : 0, x: 0 }}
                    transition={
                      prefersReducedMotion
                        ? { duration: 0 }
                        : { duration: 0.32, delay: 0.08, ease: [0.22, 1, 0.36, 1] }
                    }
                    className="flex h-full flex-col justify-between"
                  >
                    {/* Top Row: Icon circle + Number */}
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#39428F] text-white">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <span className="font-mono text-sm font-medium text-[#39428F]">
                        {field.number}
                      </span>
                    </div>

                    {/* Bottom Content: Title, Description, Coral CTA */}
                    <div className="max-w-lg">
                      <h3 className="font-display text-[32px] font-medium leading-[1.15] tracking-[-0.025em] text-[#222222]">
                        {field.name}
                      </h3>
                      <p className="mt-3 text-[17px] leading-[1.55] text-[#6B655F]">
                        {field.description}
                      </p>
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
                  </motion.div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Mobile (< 1024px): Vertical Accordion */}
        <div className="mt-8 space-y-3 lg:hidden">
          {INTERNSHIP_FIELDS.map((field, index) => {
            const isActive = index === activeIndex;
            const Icon = field.icon;
            const panelId = `mobile-field-panel-${field.slug}`;

            return (
              <div
                key={field.slug}
                className={cn(
                  "overflow-hidden rounded-[22px] border transition-colors",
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
                  onClick={() => setActiveIndex(index)}
                  onKeyDown={(e) =>
                    handleKeyNavigation(e, index, mobileButtonRefs, "vertical")
                  }
                  className="flex min-h-[56px] w-full items-center justify-between gap-3 px-5 py-4 text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#39428F]"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="shrink-0 font-mono text-xs font-medium text-[#5468C4]">
                      {field.number}
                    </span>
                    <span className="truncate font-display text-lg font-medium tracking-[-0.02em] text-[#222222]">
                      {field.name}
                    </span>
                  </div>
                  <ChevronDown
                    className={cn(
                      "h-4 w-4 shrink-0 text-[#222222] transition-transform duration-200",
                      isActive && "rotate-180"
                    )}
                    aria-hidden="true"
                  />
                </button>

                {/* Panel kept in DOM for SEO; inert & collapsed when inactive */}
                <div
                  id={panelId}
                  aria-hidden={!isActive}
                  inert={!isActive}
                  className={cn(
                    isActive
                      ? "px-5 pb-5 pt-1"
                      : "sr-only"
                  )}
                >
                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#39428F] text-white">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <h3 className="font-display text-xl font-medium tracking-[-0.02em] text-[#222222]">
                        {field.name}
                      </h3>
                      <p className="mt-1.5 text-[15px] leading-[1.55] text-[#6B655F]">
                        {field.description}
                      </p>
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

        {/* Section Bottom CTA */}
        <div className="mt-8 flex justify-center sm:mt-10">
          <Link
            href={INTERNSHIP_FIELDS_COPY.ctaHref}
            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-[#E4DED7] bg-white px-7 py-3.5 text-[15px] font-medium leading-[1.2] text-[#222222] shadow-[0_4px_14px_-6px_rgba(34,34,34,0.08)] transition-colors hover:bg-[#F6F1EC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#222222]"
          >
            <span>{INTERNSHIP_FIELDS_COPY.ctaLabel}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
