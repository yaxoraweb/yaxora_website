"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Award,
  ChevronRight,
  ClipboardCheck,
  FolderGit2,
  RefreshCw,
  ShieldCheck,
} from "lucide-react";
import type {
  InternshipCategoryKey,
  InternshipField,
} from "@/content/internshipFields";
import { INTERNSHIP_PLANS, formatInr } from "@/content/plans";
import { INTERNSHIP_TIERS } from "@/content/tiers";
import {
  getProgramProjects,
  type PlanDays,
  type TierKey,
} from "@/content/programProjects";
import { PROGRAM_PAGE_COPY } from "@/content/programPage";
import { getEnrollmentStatus } from "@/lib/enrollment";
import { FieldPickerDialog } from "@/components/internships/field-picker-dialog";

const VALID_PLAN_DAYS: PlanDays[] = [15, 30, 45, 60, 90, 180];

const CATEGORY_LABELS: Record<InternshipCategoryKey, string> = {
  build: "Build",
  "data-ai": "Data & AI",
  "secure-operate": "Secure & Operate",
};

const TIER_KEY_TO_ORDER: Record<TierKey, number> = {
  beginner: 1,
  intermediate: 2,
  advanced: 3,
  "advanced-plus": 4,
  expert: 5,
  capstone: 6,
};

const TIER_CHIP_STYLES: Record<TierKey, { bg: string; text: string }> = {
  beginner: { bg: "#D3E1FF", text: "#222222" },
  intermediate: { bg: "#B9CBF5", text: "#222222" },
  advanced: { bg: "#8FA4E6", text: "#222222" },
  "advanced-plus": { bg: "#5468C4", text: "#FFFFFF" },
  expert: { bg: "#39428F", text: "#FFFFFF" },
  capstone: { bg: "#222222", text: "#FFFFFF" },
};

const INCLUDE_ICONS = [
  FolderGit2,
  ClipboardCheck,
  RefreshCw,
  Award,
  ShieldCheck,
] as const;

const sortedDays = [...INTERNSHIP_PLANS]
  .map((p) => p.days)
  .sort((a, b) => a - b);
const DURATION_RANGE_LABEL = `${sortedDays[0]}–${sortedDays[sortedDays.length - 1]} DAYS`;

function parseValidPlan(raw: string | null): PlanDays {
  if (!raw) return 30;
  const parsed = Number(raw);
  return VALID_PLAN_DAYS.includes(parsed as PlanDays)
    ? (parsed as PlanDays)
    : 30;
}

export function ProgramPageClient({ field }: { field: InternshipField }) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const router = useRouter();
  const searchParams = useSearchParams();

  const selectedPlan = useMemo(
    () => parseValidPlan(searchParams.get("plan")),
    [searchParams]
  );
  const refParam = searchParams.get("ref");
  const stateOverride = searchParams.get("state");

  const [hasActiveEnrollment, setHasActiveEnrollment] = useState(false);
  const [pickerOpen, setPickerOpen] = useState(false);
  const desktopChangeFieldRef = useRef<HTMLButtonElement>(null);
  const mobileChangeFieldRef = useRef<HTMLButtonElement>(null);
  const activeReturnFocusRef = useRef<HTMLElement | null>(null);
  const radioRefs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    let active = true;
    async function checkStatus() {
      if (stateOverride === "blocked") {
        if (active) setHasActiveEnrollment(true);
        return;
      }
      const res = await getEnrollmentStatus();
      if (active) setHasActiveEnrollment(res.hasActive);
    }
    checkStatus();
    return () => {
      active = false;
    };
  }, [stateOverride]);

  const currentPlan =
    INTERNSHIP_PLANS.find((p) => p.days === selectedPlan) ??
    INTERNSHIP_PLANS[1];
  const levelCount = currentPlan.levelsCovered.length;
  const firstLevel = currentPlan.levelsCovered[0]?.name ?? "Beginner";
  const lastLevel =
    currentPlan.levelsCovered[levelCount - 1]?.name ?? "Intermediate";
  const levelsRange = `${firstLevel} – ${lastLevel}`;
  const formattedFee = formatInr(currentPlan.priceInr);

  const projects = getProgramProjects(field.slug, selectedPlan);

  function handleSelectPlan(days: PlanDays) {
    const params = new URLSearchParams(searchParams.toString());
    params.set("plan", String(days));
    router.replace(`/internships/${field.slug}?${params.toString()}`, {
      scroll: false,
    });
  }

  function handleRadioKeyDown(
    e: React.KeyboardEvent<HTMLButtonElement>,
    idx: number
  ) {
    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      e.preventDefault();
      const nextIdx = (idx + 1) % INTERNSHIP_PLANS.length;
      const nextPlan = INTERNSHIP_PLANS[nextIdx].days as PlanDays;
      handleSelectPlan(nextPlan);
      radioRefs.current[nextIdx]?.focus();
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      e.preventDefault();
      const prevIdx =
        (idx - 1 + INTERNSHIP_PLANS.length) % INTERNSHIP_PLANS.length;
      const prevPlan = INTERNSHIP_PLANS[prevIdx].days as PlanDays;
      handleSelectPlan(prevPlan);
      radioRefs.current[prevIdx]?.focus();
    }
  }

  const registerHref = useMemo(() => {
    const params = new URLSearchParams();
    params.set("domain", field.slug);
    params.set("plan", String(selectedPlan));
    if (refParam) params.set("ref", refParam);
    return `/register?${params.toString()}`;
  }, [field.slug, selectedPlan, refParam]);

  function openPickerFrom(btn: HTMLButtonElement | null) {
    activeReturnFocusRef.current = btn;
    setPickerOpen(true);
  }

  return (
    <div className="bg-yaxora-grid relative flex-1 pt-6 pb-28 sm:pt-8 lg:flex lg:h-full lg:min-h-0 lg:flex-col lg:overflow-hidden lg:pt-5 lg:pb-5">
      <div className="mx-auto flex w-full max-w-[1360px] flex-1 flex-col px-4 sm:px-6 lg:min-h-0 lg:px-8">
        {/* Top breadcrumb strip */}
        <nav
          aria-label="Breadcrumb"
          className="mb-4 flex shrink-0 items-center justify-between gap-4 text-[13px] text-[#6B655F] lg:mb-3.5"
        >
          <div className="flex items-center gap-1.5">
            <Link
              href="/internships"
              className="inline-flex min-h-[36px] items-center transition-colors hover:text-[#FF7448] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5468C4]"
            >
              {PROGRAM_PAGE_COPY.breadcrumbParent}
            </Link>
            <ChevronRight className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
            <span className="font-medium text-[#222222]">{field.name}</span>
          </div>

          <button
            ref={mobileChangeFieldRef}
            type="button"
            onClick={() => openPickerFrom(mobileChangeFieldRef.current)}
            className="inline-flex min-h-[36px] items-center text-[13px] font-medium text-[#5468C4] underline underline-offset-4 hover:text-[#39428F] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5468C4] lg:hidden"
          >
            {PROGRAM_PAGE_COPY.changeFieldCta}
          </button>
        </nav>

        {/* Split-Screen 2-Column Layout */}
        <div className="grid items-start gap-6 lg:min-h-0 lg:flex-1 lg:grid-cols-[minmax(0,1.22fr)_minmax(380px,0.78fr)] lg:items-stretch lg:gap-7 xl:gap-8">
          {/* LEFT COLUMN — Independent Scroll Container (Details, Duration Picker, Projects) */}
          <div className="yaxora-scroll min-w-0 space-y-6 lg:h-full lg:overflow-y-auto lg:pr-2.5 lg:pb-10">
            {/* 1. Editorial Hero Details Card */}
            <motion.header
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={
                prefersReducedMotion
                  ? { duration: 0 }
                  : { duration: 0.45, ease: [0.22, 1, 0.36, 1] }
              }
              className="overflow-hidden rounded-[28px] border border-[#E4DED7] bg-[#FFFFFF]"
            >
              <div className="p-6 sm:p-8 lg:p-9">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center rounded-full border border-[#222222]/15 bg-[#F6F1EC] px-3 py-1 font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#222222]">
                    {CATEGORY_LABELS[field.category]}
                  </span>
                  <span className="inline-flex items-center rounded-full border border-[#E4DED7] bg-[#FFFFFF] px-3 py-1 font-mono text-[11px] uppercase tracking-[0.08em] text-[#6B655F]">
                    {DURATION_RANGE_LABEL}
                  </span>
                  <span className="inline-flex items-center rounded-full bg-[#FFE4D8] px-3 py-1 font-mono text-[11px] font-medium uppercase tracking-[0.06em] text-[#222222]">
                    Track {field.number}
                  </span>
                </div>

                <h1 className="mt-5 font-sans text-[clamp(34px,4.4vw,52px)] font-medium leading-[1.04] tracking-[-0.035em] text-[#222222]">
                  {field.name}
                </h1>

                <p className="mt-4 max-w-[64ch] text-[16px] leading-[1.65] text-[#6B655F] sm:text-[17px]">
                  {field.description}
                </p>

                <ul
                  aria-label={`${field.name} focus areas`}
                  className="mt-6 flex flex-wrap gap-2"
                >
                  {field.focusAreas.map((area) => (
                    <li
                      key={area}
                      className="rounded-full border border-[#E4DED7] bg-[#FFF9F6] px-3.5 py-1.5 text-[13px] font-medium text-[#222222]"
                    >
                      {area}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Integrated subtle metadata bar inside hero card */}
              <div className="grid grid-cols-2 divide-y divide-[#E4DED7] border-t border-[#E4DED7] bg-[#FFF9F6]/60 sm:grid-cols-4 sm:divide-x sm:divide-y-0">
                <div className="px-5 py-4 sm:px-6">
                  <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#6B655F]">
                    Format
                  </p>
                  <p className="mt-1 text-[14px] font-medium text-[#222222]">
                    Fully online
                  </p>
                </div>
                <div className="border-l border-[#E4DED7] px-5 py-4 sm:border-l-0 sm:px-6">
                  <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#6B655F]">
                    Projects
                  </p>
                  <p className="mt-1 text-[14px] font-medium tabular-nums text-[#222222]">
                    {currentPlan.projects} hands-on
                  </p>
                </div>
                <div className="px-5 py-4 sm:px-6">
                  <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#6B655F]">
                    Pace
                  </p>
                  <p className="mt-1 text-[14px] font-medium tabular-nums text-[#222222]">
                    ~{currentPlan.paceDays}d / project
                  </p>
                </div>
                <div className="border-l border-[#E4DED7] px-5 py-4 sm:border-l-0 sm:px-6">
                  <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#6B655F]">
                    Starts
                  </p>
                  <p className="mt-1 text-[14px] font-medium text-[#222222]">
                    Pick your date
                  </p>
                </div>
              </div>
            </motion.header>

            {/* 2. Modern & Minimal "Choose your duration" Section */}
            <motion.section
              aria-labelledby="choose-duration-heading"
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={
                prefersReducedMotion
                  ? { duration: 0 }
                  : { duration: 0.4, delay: 0.08, ease: [0.22, 1, 0.36, 1] }
              }
              className="overflow-hidden rounded-[28px] border border-[#E4DED7] bg-[#FFFFFF]"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2 px-6 pt-6 pb-4 sm:px-8">
                <h2
                  id="choose-duration-heading"
                  className="font-sans text-[clamp(20px,2.2vw,24px)] font-medium leading-[1.15] tracking-[-0.025em] text-[#222222]"
                >
                  {PROGRAM_PAGE_COPY.durationSectionTitle}
                </h2>
                <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#6B655F]">
                  Switch anytime before registering
                </span>
              </div>

              {/* Minimal 6-Tile Day Selector */}
              <div className="px-5 pb-5 sm:px-8">
                <div
                  role="radiogroup"
                  aria-labelledby="choose-duration-heading"
                  className="grid grid-cols-3 gap-2 sm:grid-cols-6 sm:gap-2.5"
                >
                  {INTERNSHIP_PLANS.map((plan, idx) => {
                    const isSelected = plan.days === selectedPlan;
                    const badgeLabel =
                      plan.days === 60
                        ? "Most popular"
                        : plan.days === 180
                          ? "Most value"
                          : null;
                    const fee = formatInr(plan.priceInr);

                    return (
                      <button
                        key={plan.id}
                        ref={(el) => {
                          radioRefs.current[idx] = el;
                        }}
                        type="button"
                        role="radio"
                        aria-checked={isSelected}
                        tabIndex={isSelected ? 0 : -1}
                        onClick={() => handleSelectPlan(plan.days as PlanDays)}
                        onKeyDown={(e) => handleRadioKeyDown(e, idx)}
                        className={`group relative flex min-h-[104px] flex-col items-center justify-center rounded-[18px] border px-1.5 pt-5 pb-3 text-center transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5468C4] ${
                          isSelected
                            ? "border-[#222222] text-white"
                            : "border-[#E4DED7] bg-[#FFF9F6]/60 text-[#222222] hover:border-[#222222]/35 hover:bg-[#FFFFFF]"
                        }`}
                      >
                        {isSelected && (
                          <motion.span
                            layoutId="program-duration-active-pill"
                            transition={
                              prefersReducedMotion
                                ? { duration: 0 }
                                : { type: "spring", stiffness: 460, damping: 34 }
                            }
                            className="absolute inset-0 rounded-[17px] bg-[#222222] shadow-[0_10px_22px_-10px_rgba(34,34,34,0.55)]"
                          />
                        )}

                        {badgeLabel && (
                          <span
                            className={`absolute top-2 left-1/2 z-10 -translate-x-1/2 whitespace-nowrap font-mono text-[8.5px] font-semibold uppercase tracking-[0.04em] ${
                              plan.days === 60
                                ? isSelected
                                  ? "text-[#FF9B78]"
                                  : "text-[#E85C30]"
                                : isSelected
                                  ? "text-[#D3E1FF]"
                                  : "text-[#5468C4]"
                            }`}
                          >
                            {badgeLabel}
                          </span>
                        )}

                        <span className="relative z-10 font-sans text-[26px] font-semibold leading-none tracking-[-0.03em] tabular-nums">
                          {plan.days}
                        </span>
                        <span
                          className={`relative z-10 mt-1 font-mono text-[10px] uppercase tracking-[0.1em] ${
                            isSelected ? "text-white/70" : "text-[#6B655F]"
                          }`}
                        >
                          days
                        </span>
                        <span
                          className={`relative z-10 mt-2 font-mono text-[11px] tabular-nums ${
                            isSelected ? "text-[#FF9B78]" : "text-[#222222]/75"
                          }`}
                        >
                          {fee}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Minimal Active Plan Strip */}
              <div className="flex flex-col gap-3 border-t border-[#E4DED7] bg-[#FFF9F6]/65 px-6 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-8">
                <div className="flex items-center gap-3">
                  <span className="inline-flex items-center rounded-full bg-[#D3E1FF] px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-[#39428F]">
                    {currentPlan.tier}
                  </span>
                  <div className="flex items-center gap-1" aria-hidden="true">
                    {Array.from({ length: 6 }).map((_, i) => (
                      <span
                        key={i}
                        className={`h-1.5 w-4 rounded-full transition-colors ${
                          i < levelCount ? "bg-[#5468C4]" : "bg-[#E4DED7]"
                        }`}
                      />
                    ))}
                  </div>
                  <span className="font-mono text-[11px] text-[#6B655F]">
                    Levels 1–{levelCount}
                  </span>
                </div>

                <p className="font-mono text-[12px] text-[#222222]">
                  {currentPlan.projects} projects · ~{currentPlan.paceDays}d/project ·{" "}
                  <span className="text-[#6B655F]">Pick your start date</span>
                </p>
              </div>
            </motion.section>

            {/* 3. What you'll build */}
            <section
              aria-labelledby="what-youll-build-heading"
              className="overflow-hidden rounded-[28px] border border-[#E4DED7] bg-[#FFFFFF]"
            >
              <div className="border-b border-[#E4DED7] px-6 py-5 sm:px-8 sm:py-6">
                <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#5468C4]">
                  Curriculum
                </p>
                <h2
                  id="what-youll-build-heading"
                  className="mt-1 font-sans text-[clamp(22px,2.5vw,28px)] font-medium leading-[1.15] tracking-[-0.025em] text-[#222222]"
                >
                  {PROGRAM_PAGE_COPY.projectsSectionTitle}
                </h2>
                <p className="mt-1.5 text-[15px] leading-[1.55] text-[#6B655F]">
                  {PROGRAM_PAGE_COPY.projectsSectionSubtext(
                    currentPlan.projects,
                    levelsRange
                  )}
                </p>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={`projects-${selectedPlan}`}
                  initial={prefersReducedMotion ? false : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={prefersReducedMotion ? undefined : { opacity: 0 }}
                  transition={{
                    duration: prefersReducedMotion ? 0 : 0.28,
                  }}
                  className="divide-y divide-[#E4DED7]"
                >
                  {projects ? (
                    projects.map((project, idx) => {
                      const tierOrder = TIER_KEY_TO_ORDER[project.levelKey];
                      const tierMeta =
                        INTERNSHIP_TIERS.find((t) => t.order === tierOrder) ??
                        INTERNSHIP_TIERS[0];
                      const chipStyle = TIER_CHIP_STYLES[project.levelKey];
                      const concepts =
                        project.conceptsCombined ?? tierMeta.conceptsCombined;
                      const reqs =
                        project.requirementsCount ??
                        tierMeta.requirementsCount;

                      return (
                        <motion.article
                          key={`${selectedPlan}-${project.order}`}
                          initial={
                            prefersReducedMotion
                              ? false
                              : { opacity: 0, y: 10 }
                          }
                          animate={{ opacity: 1, y: 0 }}
                          transition={
                            prefersReducedMotion
                              ? { duration: 0 }
                              : {
                                  duration: 0.3,
                                  delay: idx * 0.06,
                                  ease: [0.22, 1, 0.36, 1],
                                }
                          }
                          className="p-6 sm:p-8"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-3">
                            <div className="flex items-center gap-2.5">
                              <span className="font-mono text-[13px] font-semibold text-[#5468C4]">
                                {String(project.order).padStart(2, "0")}
                              </span>
                              <span
                                style={{
                                  backgroundColor: chipStyle.bg,
                                  color: chipStyle.text,
                                }}
                                className="inline-flex items-center rounded-full px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.07em]"
                              >
                                {tierMeta.name}
                              </span>
                            </div>

                            <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#6B655F]">
                              {PROGRAM_PAGE_COPY.projectPaceBadge(
                                currentPlan.paceDays
                              )}
                            </span>
                          </div>

                          <h3 className="mt-4 font-sans text-[20px] font-medium leading-[1.25] tracking-[-0.02em] text-[#222222] sm:text-[22px]">
                            {project.title}
                          </h3>
                          <p className="mt-2.5 text-[15px] leading-[1.6] text-[#6B655F]">
                            {project.summary}
                          </p>

                          {project.skills && project.skills.length > 0 && (
                            <ul
                              aria-label={`${project.title} technologies`}
                              className="mt-4 flex flex-wrap gap-1.5"
                            >
                              {project.skills.map((skill) => (
                                <li
                                  key={skill}
                                  className="rounded-full border border-[#E4DED7] bg-[#FFF9F6] px-3 py-1 text-[12px] font-medium text-[#222222]"
                                >
                                  {skill}
                                </li>
                              ))}
                            </ul>
                          )}

                          <div className="mt-4 flex flex-wrap gap-x-6 gap-y-1 font-mono text-[12px] text-[#6B655F]">
                            <span>Concepts: {concepts}</span>
                            <span>Requirements: {reqs}</span>
                          </div>
                        </motion.article>
                      );
                    })
                  ) : (
                    <div className="p-6 sm:p-8">
                      <p className="text-[15px] text-[#6B655F]">
                        {PROGRAM_PAGE_COPY.projectsPlaceholder}
                      </p>
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </section>

            {/* Mobile-only "Every internship includes" card (desktop shows it inside the static confirmation panel) */}
            <section
              aria-labelledby="includes-heading-mobile"
              className="overflow-hidden rounded-[28px] border border-[#E4DED7] bg-[#FFFFFF] lg:hidden"
            >
              <div className="border-b border-[#E4DED7] px-6 py-5">
                <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#5468C4]">
                  Included
                </p>
                <h2
                  id="includes-heading-mobile"
                  className="mt-1 font-sans text-[22px] font-medium leading-[1.2] tracking-[-0.02em] text-[#222222]"
                >
                  {PROGRAM_PAGE_COPY.includesTitle}
                </h2>
              </div>
              <ul className="divide-y divide-[#E4DED7]">
                {PROGRAM_PAGE_COPY.includesItems.map((item, idx) => {
                  const Icon = INCLUDE_ICONS[idx % INCLUDE_ICONS.length];
                  return (
                    <li key={item} className="flex items-start gap-3.5 px-6 py-4">
                      <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#F6F1EC] text-[#222222]">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <span className="text-[14px] leading-[1.55] text-[#222222]">
                        {item}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </section>
          </div>

          {/* RIGHT COLUMN — Static Editorial Confirmation Sheet (Desktop >=1024px) */}
          <aside className="hidden lg:flex lg:h-full lg:min-h-0 lg:flex-col">
            <div className="flex max-h-full flex-col overflow-hidden rounded-[28px] border border-[#E4DED7] bg-[#FFFFFF] shadow-[0_24px_60px_-24px_rgba(34,34,34,0.14)]">
              <div className="yaxora-scroll flex-1 overflow-y-auto">
                {/* Panel Section 1: Identity & Fee */}
                <div className="border-b border-[#E4DED7] px-6 pt-5 pb-4">
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex items-center rounded-full border border-[#222222]/20 bg-[#FFFFFF] px-2.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-[#222222]">
                      {PROGRAM_PAGE_COPY.stickyCardTitle}
                    </span>

                    <button
                      ref={desktopChangeFieldRef}
                      type="button"
                      onClick={() => openPickerFrom(desktopChangeFieldRef.current)}
                      className="text-[13px] font-medium text-[#5468C4] underline-offset-4 transition-colors hover:text-[#39428F] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5468C4]"
                    >
                      {PROGRAM_PAGE_COPY.changeFieldCta}
                    </button>
                  </div>

                  <h2 className="mt-3 font-sans text-[26px] font-medium leading-[1.12] tracking-[-0.03em] text-[#222222]">
                    {field.name}
                  </h2>

                  <div className="mt-2.5 flex items-baseline justify-between gap-3">
                    <div className="flex items-baseline gap-2">
                      <AnimatePresence mode="wait">
                        <motion.span
                          key={`price-${selectedPlan}`}
                          initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={prefersReducedMotion ? undefined : { opacity: 0, y: -4 }}
                          transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
                          className="font-sans text-[24px] font-semibold leading-none tracking-[-0.03em] tabular-nums text-[#222222]"
                        >
                          {formattedFee}
                        </motion.span>
                      </AnimatePresence>
                      <span className="text-[12.5px] text-[#6B655F]">
                        cert. fee
                      </span>
                    </div>

                    <span className="rounded-full bg-[#FFE4D8] px-2.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-[0.06em] text-[#222222]">
                      Pay after pass
                    </span>
                  </div>
                </div>

                {/* Panel Section 2: Selected Duration Snapshot */}
                <div className="border-b border-[#E4DED7] bg-[#FFF9F6]/55 px-6 py-3">
                  <div className="grid grid-cols-2 gap-x-4 gap-y-2">
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#6B655F]">
                        Duration
                      </p>
                      <p className="text-[13.5px] font-semibold tabular-nums text-[#222222]">
                        {currentPlan.days} days
                      </p>
                    </div>
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#6B655F]">
                        Projects
                      </p>
                      <p className="text-[13.5px] font-semibold tabular-nums text-[#222222]">
                        {currentPlan.projects} projects
                      </p>
                    </div>
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#6B655F]">
                        Levels
                      </p>
                      <p className="text-[13.5px] font-medium text-[#222222]">
                        1–{levelCount} ({firstLevel === lastLevel ? firstLevel : currentPlan.tier})
                      </p>
                    </div>
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#6B655F]">
                        Pace
                      </p>
                      <p className="text-[13.5px] font-medium tabular-nums text-[#222222]">
                        ~{currentPlan.paceDays}d each
                      </p>
                    </div>
                  </div>
                </div>

                {/* Panel Section 3: Every internship includes */}
                <div className="px-6 py-4">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-sans text-[13.5px] font-semibold tracking-[-0.01em] text-[#222222]">
                      {PROGRAM_PAGE_COPY.includesTitle}
                    </h3>
                    <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#5468C4]">
                      0 upfront
                    </span>
                  </div>

                  <ul className="mt-2.5 space-y-2">
                    {PROGRAM_PAGE_COPY.includesItems.map((item, idx) => {
                      const Icon = INCLUDE_ICONS[idx % INCLUDE_ICONS.length];
                      return (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-[12.5px] leading-[1.4] text-[#4B4641]"
                        >
                          <span className="mt-0.5 flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-md bg-[#F6F1EC] text-[#222222]">
                            <Icon className="h-3 w-3" aria-hidden="true" />
                          </span>
                          <span>{item}</span>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </div>

              {/* Panel Footer: Pinned Full-Width CTA */}
              <div className="shrink-0 border-t border-[#E4DED7] bg-[#FFFFFF] px-5 py-3.5 sm:px-6">
                {hasActiveEnrollment ? (
                  <div className="space-y-2.5">
                    <button
                      type="button"
                      disabled
                      className="inline-flex min-h-[50px] w-full cursor-not-allowed items-center justify-center rounded-2xl bg-[#E4DED7] px-5 py-3 text-[15px] font-medium text-[#6B655F]"
                    >
                      {PROGRAM_PAGE_COPY.registerCta}
                    </button>
                    <p className="text-[12.5px] leading-[1.45] text-[#6B655F]">
                      {PROGRAM_PAGE_COPY.blockedMessage}
                    </p>
                    <Link
                      href="/dashboard"
                      className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[#5468C4] underline underline-offset-4 hover:text-[#39428F]"
                    >
                      <span>{PROGRAM_PAGE_COPY.goToDashboardCta}</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                ) : (
                  <Link
                    href={registerHref}
                    replace
                    className="group flex min-h-[52px] w-full items-center justify-between overflow-hidden rounded-2xl bg-[#FF7448] px-5 py-3 text-[15px] font-medium text-white shadow-[0_14px_30px_-10px_rgba(255,116,72,0.55)] transition-colors hover:bg-[#E85C30] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5468C4]"
                  >
                    <span>{PROGRAM_PAGE_COPY.registerCta}</span>
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/18 transition-transform group-hover:translate-x-0.5">
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </Link>
                )}
              </div>
            </div>
          </aside>
        </div>
      </div>

      {/* Mobile Fixed Bottom Bar (<1024px) */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[#E4DED7] bg-[#FFFFFF]/95 px-4 py-3 backdrop-blur-md pb-[max(0.75rem,env(safe-area-inset-bottom))] lg:hidden">
        <div className="mx-auto flex max-w-[1360px] items-center justify-between gap-4">
          <div>
            <p className="font-sans text-[15px] font-semibold tabular-nums text-[#222222]">
              {currentPlan.days} days · {formattedFee}
            </p>
            <p className="text-[12px] text-[#6B655F]">
              No upfront fee · Pay after pass
            </p>
          </div>

          {hasActiveEnrollment ? (
            <Link
              href="/dashboard"
              className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-full border border-[#222222] bg-[#FFFFFF] px-5 py-2.5 text-[14px] font-medium text-[#222222]"
            >
              {PROGRAM_PAGE_COPY.goToDashboardCta}
            </Link>
          ) : (
            <Link
              href={registerHref}
              replace
              className="inline-flex min-h-[46px] shrink-0 items-center gap-2 rounded-full bg-[#FF7448] px-5 py-2.5 text-[14px] font-medium text-white shadow-[0_8px_20px_-6px_rgba(255,116,72,0.55)] hover:bg-[#E85C30]"
            >
              <span>Register</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          )}
        </div>
      </div>

      <FieldPickerDialog
        open={pickerOpen}
        onOpenChange={setPickerOpen}
        plan={selectedPlan}
        returnFocusRef={activeReturnFocusRef}
        referralCode={refParam}
        replaceHistory
      />
    </div>
  );
}
