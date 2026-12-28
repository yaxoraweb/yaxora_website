"use client";

import React, { useMemo } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowRight, Calendar, Layers, Sparkles, X } from "lucide-react";
import {
  INTERNSHIP_FIELDS,
  type InternshipCategoryKey,
  type InternshipField,
} from "@/content/internshipFields";
import { INTERNSHIP_PLANS } from "@/content/plans";
import { CATALOGUE_COPY } from "@/content/internshipsPage";

const sortedDays = [...INTERNSHIP_PLANS]
  .map((p) => p.days)
  .sort((a, b) => a - b);
const DURATION_RANGE_LABEL = `${sortedDays[0]}–${sortedDays[sortedDays.length - 1]} DAYS`;

const CATEGORY_LABELS: Record<InternshipCategoryKey, string> = {
  build: "Build",
  "data-ai": "Data & AI",
  "secure-operate": "Secure & Operate",
};

type FooterPatternKind =
  | "diamonds"
  | "dots"
  | "chevrons"
  | "rings"
  | "grid"
  | "stripes";

const ALTERNATING_CARD_SURFACES: {
  bgClass: string;
  patternColor: string;
  pattern: FooterPatternKind;
}[] = [
  { bgClass: "bg-[#FFE4D8]", patternColor: "#FF7448", pattern: "diamonds" },
  { bgClass: "bg-[#D3E1FF]", patternColor: "#5468C4", pattern: "dots" },
  { bgClass: "bg-[#F6F1EC]", patternColor: "#6B655F", pattern: "chevrons" },
  { bgClass: "bg-[#FFE4D8]", patternColor: "#FF7448", pattern: "rings" },
  { bgClass: "bg-[#D3E1FF]", patternColor: "#5468C4", pattern: "grid" },
  { bgClass: "bg-[#F6F1EC]", patternColor: "#6B655F", pattern: "stripes" },
  { bgClass: "bg-[#FFE4D8]", patternColor: "#FF7448", pattern: "chevrons" },
  { bgClass: "bg-[#D3E1FF]", patternColor: "#5468C4", pattern: "diamonds" },
];

function CardFooterPattern({
  pattern,
  patternColor,
  patternId,
}: {
  pattern: FooterPatternKind;
  patternColor: string;
  patternId: string;
}) {
  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.15]"
    >
      <defs>
        {pattern === "diamonds" && (
          <pattern
            id={patternId}
            width="28"
            height="28"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M14 4 L24 14 L14 24 L4 14 Z"
              fill="none"
              stroke={patternColor}
              strokeWidth="1.25"
            />
          </pattern>
        )}
        {pattern === "dots" && (
          <pattern
            id={patternId}
            width="20"
            height="20"
            patternUnits="userSpaceOnUse"
          >
            <circle cx="10" cy="10" r="2" fill={patternColor} />
          </pattern>
        )}
        {pattern === "chevrons" && (
          <pattern
            id={patternId}
            width="28"
            height="20"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M4 14 L14 6 L24 14"
              fill="none"
              stroke={patternColor}
              strokeWidth="1.4"
            />
          </pattern>
        )}
        {pattern === "rings" && (
          <pattern
            id={patternId}
            width="34"
            height="34"
            patternUnits="userSpaceOnUse"
          >
            <circle
              cx="17"
              cy="17"
              r="10"
              fill="none"
              stroke={patternColor}
              strokeWidth="1.2"
            />
          </pattern>
        )}
        {pattern === "grid" && (
          <pattern
            id={patternId}
            width="24"
            height="24"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M24 0 H0 V24"
              fill="none"
              stroke={patternColor}
              strokeWidth="1"
            />
          </pattern>
        )}
        {pattern === "stripes" && (
          <pattern
            id={patternId}
            width="16"
            height="16"
            patternUnits="userSpaceOnUse"
            patternTransform="rotate(45)"
          >
            <line
              x1="0"
              y1="0"
              x2="0"
              y2="16"
              stroke={patternColor}
              strokeWidth="1.5"
            />
          </pattern>
        )}
      </defs>
      <rect width="100%" height="100%" fill={`url(#${patternId})`} />
    </svg>
  );
}

export function InternshipsCatalogue() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const selectedPlanDays = useMemo(() => {
    const raw = searchParams.get("plan");
    if (!raw) return null;
    const parsed = Number(raw);
    const isValid = INTERNSHIP_PLANS.some((p) => p.days === parsed);
    return isValid ? parsed : null;
  }, [searchParams]);

  function handleClearPlan() {
    const params = new URLSearchParams(searchParams.toString());
    params.delete("plan");
    const query = params.toString();
    router.replace(query ? `/internships?${query}` : "/internships", {
      scroll: false,
    });
  }

  return (
    <section
      id="exploreinternship"
      aria-labelledby="catalogue-heading"
      className="scroll-mt-[92px] bg-[#FFF9F6] py-8 lg:py-10"
    >
      <div className="mx-auto w-full max-w-[1320px] px-4 sm:px-6">
        <p className="text-sm font-bold uppercase tracking-[0.14em] text-[#5468C4] sm:text-base">
          {CATALOGUE_COPY.eyebrow}
        </p>

        <h2
          id="catalogue-heading"
          className="mt-3 max-w-[880px] font-sans text-[clamp(30px,4vw,46px)] font-medium leading-[1.12] tracking-[-0.03em] text-[#222222]"
        >
          {CATALOGUE_COPY.headingPrefix}
          <span className="inline-block rounded-full bg-[#D3E1FF] px-4 py-0.5 text-[#222222]">
            {CATALOGUE_COPY.headingPill}
          </span>
          {CATALOGUE_COPY.headingSuffix}
        </h2>

        <p className="mt-3 max-w-[740px] text-[18px] font-normal leading-[1.6] text-[#6B655F]">
          {CATALOGUE_COPY.intro}
        </p>

        {/* Selected plan pill from ?plan={days} */}
        {selectedPlanDays !== null && (
          <div className="mt-5">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#5468C4]/30 bg-[#D3E1FF] px-4 py-1.5 text-[14px] font-medium text-[#39428F]">
              <span>Selected plan: {selectedPlanDays} days</span>
              <button
                type="button"
                onClick={handleClearPlan}
                aria-label="Clear selected plan"
                className="inline-flex h-7 w-7 items-center justify-center rounded-full text-[#39428F] transition-colors hover:bg-[#FFFFFF]/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#39428F]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        )}

        {/* Cards grid */}
        <div className="mt-7 grid grid-cols-1 gap-6 md:grid-cols-2 lg:mt-8 lg:grid-cols-3">
          {INTERNSHIP_FIELDS.map((field: InternshipField, idx: number) => {
            const href =
              selectedPlanDays !== null
                ? `/internships/${field.slug}?plan=${selectedPlanDays}`
                : `/internships/${field.slug}`;
            const surface =
              ALTERNATING_CARD_SURFACES[idx % ALTERNATING_CARD_SURFACES.length];
            const categoryLabel = CATEGORY_LABELS[field.category];

            return (
              <div key={field.slug} className="flex">
                <Link
                  href={href}
                  aria-label={`${field.name}, explore internship`}
                  className="group flex min-h-[380px] w-full flex-col overflow-hidden rounded-[24px] border border-[#E4DED7] bg-[#FFFFFF] transition-all duration-200 hover:-translate-y-1 hover:border-[#5468C4] hover:shadow-[0_14px_34px_rgba(34,34,34,0.08)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5468C4]"
                >
                  {/* Top content area */}
                  <div className="flex flex-1 flex-col p-7">
                    <div className="flex items-start justify-between gap-4">
                      <h3 className="font-sans text-[26px] font-medium leading-[1.2] tracking-[-0.02em] text-[#222222]">
                        {field.name}
                      </h3>
                      <span
                        aria-hidden="true"
                        className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#E4DED7] text-[#222222] transition-colors group-hover:border-[#5468C4] group-hover:text-[#5468C4]"
                      >
                        <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                      </span>
                    </div>

                    <p className="mt-4 line-clamp-4 text-[15px] font-normal leading-[1.55] text-[#6B655F]">
                      {field.description}
                    </p>
                  </div>

                  {/* Alternating colored patterned footer band */}
                  <div
                    className={`relative flex min-h-[156px] flex-col justify-end overflow-hidden p-6 ${surface.bgClass}`}
                  >
                    <CardFooterPattern
                      pattern={surface.pattern}
                      patternColor={surface.patternColor}
                      patternId={`pattern-${field.slug}`}
                    />

                    <div className="relative z-10 flex flex-wrap gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFFFFF]/85 px-3 py-1 font-mono text-[12px] uppercase tracking-[0.04em] text-[#222222]">
                        <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                        {categoryLabel}
                      </span>
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFFFFF]/85 px-3 py-1 font-mono text-[12px] uppercase tracking-[0.04em] text-[#222222]">
                        <Calendar
                          className="h-3.5 w-3.5"
                          aria-hidden="true"
                        />
                        {DURATION_RANGE_LABEL}
                      </span>
                      {field.focusAreas.slice(0, 2).map((area) => (
                        <span
                          key={area}
                          className="inline-flex items-center gap-1.5 rounded-full bg-[#FFFFFF]/85 px-3 py-1 font-mono text-[12px] uppercase tracking-[0.04em] text-[#222222]"
                        >
                          <Sparkles
                            className="h-3.5 w-3.5"
                            aria-hidden="true"
                          />
                          {area}
                        </span>
                      ))}
                    </div>
                  </div>
                </Link>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
