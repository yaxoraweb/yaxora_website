"use client";

import React, { useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";
import {
  ACADEMY_COURSE_CATEGORIES,
  ACADEMY_COURSE_OPTIONS,
  ACADEMY_MAX_COURSES,
  ACADEMY_VOTE_COPY,
  OTHER_COURSE_LABEL,
  OTHER_COURSE_VALUE,
  type AcademyCourseCategory,
} from "@/content/academyPage";

interface AcademyVoteSectionProps {
  selectedCourses: string[];
  onToggleCourse: (slug: string) => void;
  onOpenWaitlist: () => void;
}

const DISPLAY_GROUPS = ACADEMY_COURSE_CATEGORIES.filter((c) => c.key !== "all");

export function AcademyVoteSection({
  selectedCourses,
  onToggleCourse,
  onOpenWaitlist,
}: AcademyVoteSectionProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [activeCategory, setActiveCategory] =
    useState<AcademyCourseCategory>("all");
  const atMax = selectedCourses.length >= ACADEMY_MAX_COURSES;

  const groupedCourses = useMemo(() => {
    if (activeCategory !== "all") {
      const cat = DISPLAY_GROUPS.find((c) => c.key === activeCategory);
      const items = ACADEMY_COURSE_OPTIONS.filter(
        (c) => c.category === activeCategory
      );
      return cat ? [{ key: cat.key, label: cat.label, items }] : [];
    }

    return DISPLAY_GROUPS.map((cat) => ({
      key: cat.key,
      label: cat.label,
      items: ACADEMY_COURSE_OPTIONS.filter((c) => c.category === cat.key),
    }));
  }, [activeCategory]);

  function renderChip(value: string, label: string, isOther = false) {
    const isSelected = selectedCourses.includes(value);
    const isDisabled = atMax && !isSelected;

    return (
      <button
        key={value}
        type="button"
        aria-pressed={isSelected}
        disabled={isDisabled}
        onClick={() => onToggleCourse(value)}
        className={`inline-flex min-h-[42px] items-center gap-2 rounded-full border px-4 py-2 text-[14px] font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5468C4] ${
          isSelected
            ? "border-[#222222] bg-[#222222] text-white"
            : isDisabled
              ? "cursor-not-allowed border-[#E4DED7] bg-[#F6F1EC]/55 text-[#6B655F]/50"
              : isOther
                ? "border-dashed border-[#5468C4]/50 bg-[#EDF2FF]/50 text-[#39428F] hover:border-[#5468C4] hover:bg-[#D3E1FF]/50"
                : "border-[#E4DED7] bg-[#FFF9F6]/65 text-[#222222] hover:border-[#222222]/35 hover:bg-[#FFFFFF]"
        }`}
      >
        {isSelected && (
          <Check
            className="h-3.5 w-3.5 shrink-0 stroke-[2.75] text-[#FF9B78]"
            aria-hidden="true"
          />
        )}
        <span>{label}</span>
      </button>
    );
  }

  return (
    <section
      id="what-should-we-teach"
      aria-labelledby="academy-vote-heading"
      className="scroll-mt-[92px] py-14 sm:py-20"
    >
      <div className="mx-auto w-full max-w-[1320px] px-4 sm:px-6">
        <div className="overflow-hidden rounded-[32px] border border-[#E4DED7] bg-[#FFFFFF] shadow-[0_20px_50px_-28px_rgba(34,34,34,0.12)]">
          {/* Header */}
          <div className="flex flex-col gap-4 border-b border-[#E4DED7] px-6 py-7 sm:flex-row sm:items-end sm:justify-between sm:px-10 sm:py-8">
            <div className="max-w-2xl">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#5468C4]">
                {ACADEMY_VOTE_COPY.eyebrow}
              </p>
              <h2
                id="academy-vote-heading"
                className="mt-2 font-sans text-[clamp(28px,3.4vw,40px)] font-medium leading-[1.1] tracking-[-0.03em] text-[#222222]"
              >
                {ACADEMY_VOTE_COPY.heading}
              </h2>
              <p className="mt-2.5 text-[16px] leading-[1.6] text-[#6B655F]">
                {ACADEMY_VOTE_COPY.helper}
              </p>
            </div>

            <span
              className={`inline-flex w-fit items-center rounded-full px-3.5 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.06em] ${
                atMax
                  ? "bg-[#FFE4D8] text-[#C94A22]"
                  : "bg-[#F6F1EC] text-[#222222]"
              }`}
            >
              {selectedCourses.length} / {ACADEMY_MAX_COURSES} selected
            </span>
          </div>

          {/* Calm Category Filter Tabs */}
          <div className="border-b border-[#E4DED7] bg-[#FFF9F6]/65 px-6 py-3.5 sm:px-10">
            <div
              role="tablist"
              aria-label="Course categories"
              className="flex gap-1.5 overflow-x-auto pb-1 sm:flex-wrap sm:pb-0"
            >
              {ACADEMY_COURSE_CATEGORIES.map((cat) => {
                const isActive = activeCategory === cat.key;
                return (
                  <button
                    key={cat.key}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveCategory(cat.key)}
                    className={`relative shrink-0 rounded-full px-4 py-2 text-[13.5px] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5468C4] ${
                      isActive
                        ? "text-white"
                        : "text-[#6B655F] hover:bg-[#FFFFFF] hover:text-[#222222]"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="academy-course-category-pill"
                        transition={
                          prefersReducedMotion
                            ? { duration: 0 }
                            : { duration: 0.2, ease: [0.22, 1, 0.36, 1] }
                        }
                        className="absolute inset-0 rounded-full bg-[#222222]"
                      />
                    )}
                    <span className="relative z-10">{cat.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Clean Organized Course Groups (single gentle opacity crossfade) */}
          <div className="p-6 sm:p-10">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={activeCategory}
                initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
                transition={{ duration: prefersReducedMotion ? 0 : 0.16 }}
                role="group"
                aria-labelledby="academy-vote-heading"
                className="space-y-6"
              >
                {groupedCourses.map((group) => (
                  <div key={group.key}>
                    {activeCategory === "all" && (
                      <p className="mb-2.5 font-mono text-[10.5px] font-medium uppercase tracking-[0.12em] text-[#6B655F]">
                        {group.label}
                      </p>
                    )}
                    <div className="flex flex-wrap gap-2">
                      {group.items.map((opt) =>
                        renderChip(opt.value, opt.label)
                      )}
                    </div>
                  </div>
                ))}

                {/* Always-available Something else option */}
                <div className="border-t border-[#E4DED7]/80 pt-5">
                  {renderChip(OTHER_COURSE_VALUE, OTHER_COURSE_LABEL, true)}
                </div>
              </motion.div>
            </AnimatePresence>

            {atMax && (
              <p className="mt-5 text-[13.5px] font-medium text-[#C94A22]">
                {ACADEMY_VOTE_COPY.maxReachedNote} — uncheck one to swap it out.
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Sticky Selection Bar */}
      <AnimatePresence>
        {selectedCourses.length > 0 && (
          <motion.div
            initial={
              prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 16 }
            }
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 16 }}
            transition={{
              duration: prefersReducedMotion ? 0 : 0.2,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="fixed inset-x-0 bottom-4 z-40 px-4 pb-[env(safe-area-inset-bottom)]"
          >
            <div className="mx-auto flex max-w-[540px] items-center justify-between gap-4 rounded-full border border-[#E4DED7] bg-[#FFFFFF]/95 py-2.5 pr-2.5 pl-5 shadow-[0_18px_45px_-14px_rgba(34,34,34,0.22)] backdrop-blur-md">
              <p className="text-[14px] font-medium text-[#222222] sm:text-[15px]">
                {ACADEMY_VOTE_COPY.stickyBarLabel(selectedCourses.length)}
              </p>

              <button
                type="button"
                onClick={onOpenWaitlist}
                className="inline-flex min-h-[42px] shrink-0 items-center gap-2 rounded-full bg-[#FF7448] px-5 py-2 text-[14px] font-medium text-white transition-colors hover:bg-[#E85C30] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5468C4]"
              >
                <span>{ACADEMY_VOTE_COPY.stickyBarCta}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
