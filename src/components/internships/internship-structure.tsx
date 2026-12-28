"use client";

import React, { useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Flag, Layers } from "lucide-react";
import { INTERNSHIP_TIERS } from "@/content/tiers";
import {
  INTERNSHIP_PLANS,
  formatInr,
  type InternshipPlan,
} from "@/content/plans";
import type { PlanDays } from "@/content/programProjects";
import { STRUCTURE_COPY } from "@/content/internshipsPage";
import { FieldPickerDialog } from "@/components/internships/field-picker-dialog";

const LADDER_HEIGHTS = [96, 140, 184, 228, 272, 316] as const;

const LADDER_COLORS = [
  { bg: "#D3E1FF", text: "#222222" },
  { bg: "#B9CBF5", text: "#222222" },
  { bg: "#8FA4E6", text: "#222222" },
  { bg: "#5468C4", text: "#FFFFFF" },
  { bg: "#39428F", text: "#FFFFFF" },
  { bg: "#222222", text: "#FFFFFF" },
] as const;

const MINI_LADDER_HEIGHTS = [12, 18, 24, 30, 37, 44] as const;
const MOBILE_INDENTS = [0, 16, 32, 48, 64, 80] as const;

export function InternshipStructure() {
  const prefersReducedMotion = useReducedMotion();
  const [activePlanDays, setActivePlanDays] = useState<number | null>(null);
  const [hoveredTierOrder, setHoveredTierOrder] = useState<number | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [dialogPlan, setDialogPlan] = useState<PlanDays | null>(null);
  const returnFocusRef = useRef<HTMLElement | null>(null);

  function handleOpenFieldPicker(
    days: number,
    triggerEl: HTMLButtonElement | null
  ) {
    setHoveredTierOrder(null);
    setActivePlanDays(null);
    returnFocusRef.current = triggerEl;
    setDialogPlan(days as PlanDays);
    setDialogOpen(true);
  }

  return (
    <section
      id="internshipstructure"
      aria-labelledby="structure-heading"
      className="scroll-mt-[92px] bg-[#FFF9F6] py-8 lg:py-10"
    >
      <div className="mx-auto w-full max-w-[1320px] px-4 sm:px-6">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={
            prefersReducedMotion
              ? { duration: 0 }
              : { duration: 0.55, ease: [0.22, 1, 0.36, 1] }
          }
        >
          <p className="text-sm font-bold uppercase tracking-[0.14em] text-[#5468C4] sm:text-base">
            {STRUCTURE_COPY.eyebrow}
          </p>
          <h2
            id="structure-heading"
            className="mt-3 max-w-[820px] font-sans text-[clamp(30px,4vw,46px)] font-medium leading-[1.1] tracking-[-0.03em] text-[#222222]"
          >
            {STRUCTURE_COPY.heading}
          </h2>
          <p className="mt-4 max-w-[700px] text-[18px] font-normal leading-[1.6] text-[#6B655F]">
            {STRUCTURE_COPY.intro}
          </p>
        </motion.div>

        {/* 5A. Level Ladder — Desktop & Tablet (>=768px) */}
        <div className="mt-8 hidden md:block">
          {/* Axis cue */}
          <div className="mb-4 flex items-center gap-3">
            <span className="font-mono text-[12px] uppercase tracking-[0.06em] text-[#6B655F]">
              {STRUCTURE_COPY.axisLabel}
            </span>
            <div className="flex flex-1 items-center" aria-hidden="true">
              <div className="h-[1px] flex-1 bg-[#222222]/25" />
              <ArrowRight className="h-3.5 w-3.5 -ml-1 text-[#222222]/50" />
            </div>
          </div>

          {/* 6 ascending columns on a shared 2px #222222 baseline */}
          <div className="mt-6 grid grid-cols-6 items-end gap-3 border-b-2 border-[#222222] pb-0">
            {INTERNSHIP_TIERS.map((tier, idx) => {
              const height = LADDER_HEIGHTS[idx];
              const palette = LADDER_COLORS[idx];
              const orderLabel = String(tier.order).padStart(2, "0");
              const isTierHovered = hoveredTierOrder === tier.order;
              const popupPositionClass =
                tier.order === 1
                  ? "left-0"
                  : tier.order === 6
                    ? "right-0"
                    : "left-1/2 -translate-x-1/2";

              return (
                <div
                  key={tier.order}
                  className={`relative flex flex-col justify-end ${
                    isTierHovered ? "z-30" : "z-10"
                  }`}
                  onMouseEnter={() => setHoveredTierOrder(tier.order)}
                  onMouseLeave={() => setHoveredTierOrder(null)}
                >
                  {/* Slow & smooth pop-up card on tier hover/focus */}
                  <AnimatePresence>
                    {isTierHovered && (
                      <motion.div
                        role="tooltip"
                        initial={
                          prefersReducedMotion
                            ? { opacity: 1 }
                            : { opacity: 0, y: 14, scale: 0.96 }
                        }
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={
                          prefersReducedMotion
                            ? { opacity: 0 }
                            : { opacity: 0, y: 10, scale: 0.97 }
                        }
                        transition={
                          prefersReducedMotion
                            ? { duration: 0 }
                            : { duration: 0.45, ease: [0.22, 1, 0.36, 1] }
                        }
                        className={`pointer-events-none absolute bottom-full mb-3 w-[256px] rounded-[20px] border border-[#E4DED7] bg-[#FFFFFF] p-4 shadow-[0_18px_42px_rgba(34,34,34,0.14)] ${popupPositionClass}`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#FF7448]">
                            Level {orderLabel}
                          </span>
                          <span className="font-sans text-[14px] font-semibold text-[#222222]">
                            {tier.name}
                          </span>
                        </div>

                        <div className="mt-3 space-y-2 border-t border-[#E4DED7] pt-3">
                          <div className="rounded-[12px] bg-[#FFF9F6] px-3 py-2">
                            <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#6B655F]">
                              Concepts combined
                            </p>
                            <p className="mt-0.5 text-[13px] font-medium text-[#222222]">
                              {tier.conceptsCombined}
                            </p>
                          </div>

                          <div className="rounded-[12px] bg-[#D3E1FF]/45 px-3 py-2">
                            <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#39428F]/80">
                              Requirements
                            </p>
                            <p className="mt-0.5 text-[13px] font-semibold text-[#39428F]">
                              {tier.requirementsCount} requirements
                            </p>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <motion.div
                    tabIndex={0}
                    onFocus={() => setHoveredTierOrder(tier.order)}
                    onBlur={() => setHoveredTierOrder(null)}
                    initial={prefersReducedMotion ? false : { scaleY: 0 }}
                    whileInView={{ scaleY: 1 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={
                      prefersReducedMotion
                        ? { duration: 0 }
                        : {
                          duration: 0.6,
                          delay: idx * 0.08,
                          ease: [0.22, 1, 0.36, 1],
                        }
                    }
                    style={{
                      height: `${height}px`,
                      backgroundColor: palette.bg,
                      color: palette.text,
                      transformOrigin: "bottom",
                    }}
                    className="group relative flex flex-col justify-between rounded-t-[20px] p-4 transition-all duration-200 hover:-translate-y-1.5 focus-visible:-translate-y-1.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5468C4]"
                    aria-label={`Level ${orderLabel}: ${tier.name}`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[22px] font-semibold tracking-tight">
                        {orderLabel}
                      </span>
                      {tier.order === 6 && (
                        <Flag className="h-5 w-5" aria-hidden="true" />
                      )}
                    </div>
                  </motion.div>
                </div>
              );
            })}
          </div>

          {/* Labels aligned under each column */}
          <div className="mt-4 grid grid-cols-6 gap-3">
            {INTERNSHIP_TIERS.map((tier, idx) => {
              return (
                <motion.div
                  key={tier.order}
                  initial={prefersReducedMotion ? false : { opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={
                    prefersReducedMotion
                      ? { duration: 0 }
                      : { duration: 0.4, delay: 0.35 + idx * 0.06 }
                  }
                >
                  <p className="font-sans text-[18px] font-medium text-[#222222]">
                    {tier.name}
                  </p>
                  <p className="mt-1.5 text-[14px] font-normal leading-[1.5] text-[#6B655F]">
                    {tier.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* 5A. Mobile Vertical Staircase (<768px) */}
        <div className="mt-10 space-y-3 md:hidden">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[12px] uppercase tracking-[0.06em] text-[#6B655F]">
              {STRUCTURE_COPY.axisLabel}
            </span>
          </div>

          <div className="space-y-2.5">
            {INTERNSHIP_TIERS.map((tier, idx) => {
              const palette = LADDER_COLORS[idx];
              const indent = MOBILE_INDENTS[idx];
              const orderLabel = String(tier.order).padStart(2, "0");

              return (
                <div
                  key={tier.order}
                  style={{
                    marginLeft: `${indent}px`,
                    backgroundColor: palette.bg,
                    color: palette.text,
                  }}
                  className="rounded-[16px] p-4 transition-all duration-200"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <span className="font-mono text-[14px] font-semibold">
                        {orderLabel}
                      </span>
                      <span className="font-sans text-[17px] font-medium">
                        {tier.name}
                      </span>
                    </div>
                    {tier.order === 6 && (
                      <Flag className="h-4 w-4 shrink-0" aria-hidden="true" />
                    )}
                  </div>
                  <p
                    className={`mt-1.5 text-[13px] leading-[1.45] ${palette.text === "#FFFFFF"
                      ? "text-white/85"
                      : "text-[#222222]/80"
                      }`}
                  >
                    {tier.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* 5B. Duration Plan Cards */}
        <div className="mt-12">
          <h3 className="font-sans text-[28px] font-medium leading-[1.2] tracking-[-0.02em] text-[#222222]">
            {STRUCTURE_COPY.plansSubheading}
          </h3>
          <p className="mt-3 max-w-[680px] text-[17px] font-normal leading-[1.6] text-[#6B655F]">
            {STRUCTURE_COPY.plansIntro}
          </p>

          <div className="mt-7 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {INTERNSHIP_PLANS.map((plan: InternshipPlan) => {
              const levelCount = plan.levelsCovered.length;
              const firstLevel = plan.levelsCovered[0]?.name ?? "Beginner";
              const lastLevel =
                plan.levelsCovered[levelCount - 1]?.name ?? "Beginner";
              const formattedPrice = formatInr(plan.priceInr);
              const isSelected = activePlanDays === plan.days;

              return (
                <article
                  key={plan.id}
                  tabIndex={0}
                  onMouseEnter={() => setActivePlanDays(plan.days)}
                  onMouseLeave={() => setActivePlanDays(null)}
                  onFocus={() => setActivePlanDays(plan.days)}
                  onBlur={(e) => {
                    if (!e.currentTarget.contains(e.relatedTarget as Node)) {
                      setActivePlanDays(null);
                    }
                  }}
                  onClick={() => setActivePlanDays(plan.days)}
                  className={`relative flex min-h-[340px] flex-col justify-between rounded-[28px] border bg-[#FFFFFF] p-7 transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5468C4] ${isSelected
                    ? "z-20 border-[#FF7448] shadow-[0_12px_30px_rgba(255,116,72,0.12)]"
                    : "z-10 border-[#E4DED7] hover:border-[#5468C4]"
                    }`}
                >
                  {/* Smooth pop-up card on hover/focus showing projects & difficulty */}
                  <AnimatePresence>
                    {isSelected && (
                      <motion.div
                        role="tooltip"
                        initial={
                          prefersReducedMotion
                            ? { opacity: 1 }
                            : { opacity: 0, y: 14, scale: 0.96 }
                        }
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={
                          prefersReducedMotion
                            ? { opacity: 0 }
                            : { opacity: 0, y: 10, scale: 0.97 }
                        }
                        transition={
                          prefersReducedMotion
                            ? { duration: 0 }
                            : { duration: 0.45, ease: [0.22, 1, 0.36, 1] }
                        }
                        className="pointer-events-none absolute bottom-full left-1/2 z-30 mb-3 hidden w-[290px] -translate-x-1/2 rounded-[20px] border border-[#E4DED7] bg-[#FFFFFF] p-4 shadow-[0_18px_42px_rgba(34,34,34,0.14)] md:block"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#FF7448]">
                            {plan.days} Days Plan
                          </span>
                          <span className="font-mono text-[11px] font-medium text-[#39428F]">
                            {levelCount} Levels
                          </span>
                        </div>

                        <div className="mt-3 space-y-2 border-t border-[#E4DED7] pt-3">
                          <div className="rounded-[12px] bg-[#FFF9F6] px-3 py-2">
                            <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#6B655F]">
                              Projects
                            </p>
                            <p className="mt-0.5 text-[13px] font-medium text-[#222222]">
                              {plan.projects} projects · ~{plan.paceDays} days each
                            </p>
                          </div>

                          <div className="rounded-[12px] bg-[#D3E1FF]/45 px-3 py-2">
                            <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#39428F]/80">
                              Difficulty covered
                            </p>
                            <p className="mt-0.5 text-[13px] font-semibold text-[#39428F]">
                              {firstLevel} to {lastLevel}
                            </p>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                  {/* Screen reader full summary */}
                  <span className="sr-only">
                    {plan.days} days, covers levels 1 to {levelCount},{" "}
                    {plan.projects} projects, certificate fee {formattedPrice},
                    payable after you pass.
                  </span>

                  <div>
                    {/* Top row: optional Full path badge + Layers icon / levels */}
                    <div className="flex items-center justify-between gap-3">
                      <div>
                        {plan.days === 180 && (
                          <span className="inline-flex items-center rounded-full bg-[#D3E1FF] px-3 py-1 font-sans text-[12px] font-semibold text-[#39428F]">
                            {STRUCTURE_COPY.fullPathBadge}
                          </span>
                        )}
                      </div>
                      <span className="inline-flex items-center gap-1.5 font-mono text-[12px] text-[#6B655F]">
                        <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                        {levelCount} levels
                      </span>
                    </div>

                    {/* Big duration number */}
                    <div className="mt-4 flex items-baseline gap-2">
                      <span className="font-sans text-[64px] font-medium leading-none tracking-[-0.04em] text-[#222222]">
                        {plan.days}
                      </span>
                      <span className="font-sans text-[20px] font-normal text-[#6B655F]">
                        days
                      </span>
                    </div>

                    {/* Mini ladder */}
                    <div
                      className="mt-6 flex items-end gap-[6px]"
                      aria-label={`Covers levels 1 to ${levelCount} of 6`}
                      role="img"
                    >
                      {MINI_LADDER_HEIGHTS.map((barHeight, barIdx) => {
                        const covered = barIdx < levelCount;
                        return (
                          <motion.span
                            key={barIdx}
                            initial={
                              prefersReducedMotion ? false : { scaleY: 0 }
                            }
                            whileInView={{ scaleY: 1 }}
                            viewport={{ once: true, amount: 0.2 }}
                            transition={
                              prefersReducedMotion
                                ? { duration: 0 }
                                : {
                                  duration: 0.35,
                                  delay: barIdx * 0.05,
                                  ease: "easeOut",
                                }
                            }
                            style={{
                              height: `${barHeight}px`,
                              transformOrigin: "bottom",
                            }}
                            className={`block w-[14px] rounded-t-[4px] ${covered ? "bg-[#5468C4]" : "bg-[#E4DED7]"
                              }`}
                          />
                        );
                      })}
                    </div>

                    {/* Level span + stats + fee */}
                    <p className="mt-5 font-sans text-[16px] font-medium text-[#222222]">
                      {firstLevel} to {lastLevel}
                    </p>
                    <p className="mt-1.5 text-[14px] font-normal text-[#6B655F]">
                      {plan.projects} projects · about {plan.paceDays} days each
                    </p>
                    <p className="mt-3 text-[14px] font-normal text-[#6B655F]">
                      <span className="font-medium text-[15px] text-[#222222]">
                        {formattedPrice}
                      </span>{" "}
                      certificate fee, payable only after you pass
                    </p>
                  </div>

                  {/* Secondary pill button */}
                  <div className="mt-7">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleOpenFieldPicker(plan.days, e.currentTarget);
                      }}
                      className="inline-flex min-h-[44px] w-full items-center justify-center rounded-full border border-[#222222] bg-[#FFFFFF] px-5 py-2.5 text-[14px] font-medium text-[#222222] transition-colors hover:border-[#FF7448] hover:bg-[#FF7448] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5468C4]"
                    >
                      {STRUCTURE_COPY.planCtaLabel}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>

          <p className="mt-6 text-[15px] font-normal text-[#6B655F]">
            {STRUCTURE_COPY.footerNote}
          </p>
        </div>
      </div>

      <FieldPickerDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        plan={dialogPlan}
        returnFocusRef={returnFocusRef}
      />
    </section>
  );
}
