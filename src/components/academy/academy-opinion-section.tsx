"use client";

import React from "react";
import { ArrowRight, Check, Minus } from "lucide-react";
import {
  ACADEMY_FORMATTED_PRICE,
  ACADEMY_OPINION_COPY,
} from "@/content/academyPage";

export type PriceOpinionValue = "" | "yes" | "maybe" | "too_high";
export type PreferredTimeValue = "" | "weekday_evenings" | "weekends" | "either";

interface AcademyOpinionSectionProps {
  onContinueToWaitlist: () => void;
}

export function AcademyOpinionSection({
  onContinueToWaitlist,
}: AcademyOpinionSectionProps) {
  return (
    <section
      id="why-live-batch"
      aria-labelledby="academy-compare-heading"
      className="scroll-mt-[92px] py-8 sm:py-12"
    >
      <div className="mx-auto w-full max-w-[1320px] px-4 sm:px-6">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-stretch lg:gap-7">
          {/* Left: Confident Value & Price Anchor */}
          <div className="flex flex-col justify-between rounded-[32px] border border-[#E4DED7] bg-[#FFFFFF] p-7 shadow-[0_20px_50px_-28px_rgba(34,34,34,0.12)] sm:p-9 lg:col-span-5">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#5468C4]">
                {ACADEMY_OPINION_COPY.eyebrow}
              </p>
              <h2
                id="academy-compare-heading"
                className="mt-2 font-sans text-[clamp(26px,3vw,36px)] font-medium leading-[1.1] tracking-[-0.03em] text-[#222222]"
              >
                {ACADEMY_OPINION_COPY.heading}
              </h2>
              <p className="mt-3 text-[15.5px] leading-[1.6] text-[#6B655F]">
                {ACADEMY_OPINION_COPY.subtext}
              </p>

              {/* Price block */}
              <div className="mt-6 rounded-[20px] border border-[#E4DED7] bg-[#FFF9F6] px-5 py-4">
                <div className="flex items-baseline justify-between gap-3">
                  <span className="font-sans text-[34px] font-semibold leading-none tracking-[-0.035em] tabular-nums text-[#222222]">
                    {ACADEMY_FORMATTED_PRICE}
                  </span>
                  <span className="rounded-full bg-[#FFE4D8] px-3 py-1 font-mono text-[10.5px] font-semibold uppercase tracking-[0.06em] text-[#C94A22]">
                    {ACADEMY_OPINION_COPY.pricePerDay}
                  </span>
                </div>
                <p className="mt-1.5 font-mono text-[11px] uppercase tracking-[0.08em] text-[#6B655F]">
                  {ACADEMY_OPINION_COPY.priceLabel}
                </p>
              </div>

              {/* Crisp highlights */}
              <ul className="mt-6 space-y-2.5">
                {ACADEMY_OPINION_COPY.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-[14.5px] leading-[1.45] text-[#222222]"
                  >
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#D3E1FF] text-[#39428F]">
                      <Check className="h-3 w-3 stroke-[3]" aria-hidden="true" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8">
              <button
                type="button"
                onClick={onContinueToWaitlist}
                className="inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-full bg-[#FF7448] px-6 py-3 text-[15px] font-medium text-white shadow-[0_12px_28px_-8px_rgba(255,116,72,0.55)] transition-colors hover:bg-[#E85C30] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5468C4]"
              >
                <span>{ACADEMY_OPINION_COPY.cta}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <p className="mt-2.5 text-center text-[12.5px] text-[#6B655F]">
                {ACADEMY_OPINION_COPY.ctaNote}
              </p>
            </div>
          </div>

          {/* Right: Calm Side-by-Side Comparison */}
          <div className="flex flex-col overflow-hidden rounded-[32px] border border-[#E4DED7] bg-[#FFFFFF] shadow-[0_20px_50px_-28px_rgba(34,34,34,0.12)] lg:col-span-7">
            <div className="grid grid-cols-[0.9fr_1fr_1.15fr] border-b border-[#E4DED7] bg-[#FFF9F6]/75 px-5 py-4 font-mono text-[10.5px] font-semibold uppercase tracking-[0.1em] sm:px-7">
              <span className="text-[#6B655F]">Feature</span>
              <span className="text-[#6B655F]">
                {ACADEMY_OPINION_COPY.compareLeftLabel}
              </span>
              <span className="text-[#5468C4]">
                {ACADEMY_OPINION_COPY.compareRightLabel}
              </span>
            </div>

            <div className="flex flex-1 flex-col divide-y divide-[#E4DED7]">
              {ACADEMY_OPINION_COPY.compareRows.map((row) => (
                <div
                  key={row.label}
                  className="grid flex-1 grid-cols-[0.9fr_1fr_1.15fr] items-center gap-3 px-5 py-5 sm:px-7"
                >
                  <span className="font-mono text-[11px] font-medium uppercase tracking-[0.06em] text-[#6B655F]">
                    {row.label}
                  </span>

                  <span className="inline-flex items-center gap-2 text-[14px] text-[#6B655F]">
                    <Minus
                      className="h-3.5 w-3.5 shrink-0 text-[#CFC7BE]"
                      aria-hidden="true"
                    />
                    <span>{row.left}</span>
                  </span>

                  <span className="inline-flex items-center gap-2.5 text-[14.5px] font-medium text-[#222222]">
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#222222] text-white">
                      <Check
                        className="h-3 w-3 stroke-[3] text-[#FF9B78]"
                        aria-hidden="true"
                      />
                    </span>
                    <span>{row.right}</span>
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
