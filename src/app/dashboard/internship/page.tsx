"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { formatInr } from "@/content/plans";
import { useDashboard } from "@/components/dashboard/dashboard-provider";
import { EnrollmentStatusPill } from "@/components/dashboard/status-badge";
import { TimelineDimension } from "@/components/dashboard/timeline-dimension";
import { BuildSheetJourney } from "@/components/dashboard/build-sheet-journey";
import {
  DashboardErrorPanel,
  DashboardLoadingSkeleton,
} from "@/components/dashboard/dashboard-feedback";

export default function DashboardInternshipPage() {
  const { isLoading, errorMessage, retryLoad, enrollment, derived } =
    useDashboard();

  if (isLoading) return <DashboardLoadingSkeleton />;
  if (errorMessage) {
    return <DashboardErrorPanel message={errorMessage} onRetry={retryLoad} />;
  }

  if (!enrollment) {
    return (
      <div className="space-y-5">
        <header>
          <h1 className="text-[28px] leading-[1.15] font-semibold tracking-[-0.03em] text-[#222222] sm:text-[34px]">
            Internship{" "}
            <span className="font-accent font-normal italic text-[#FF7448]">
              journey
            </span>
          </h1>
          <p className="mt-1 text-[14.5px] text-[#6B655F]">
            You have no active internship right now.
          </p>
        </header>

        <section className="rounded-[16px] border border-dashed border-[#C9C1B8] bg-white p-8">
          <h2 className="text-[21px] font-semibold tracking-[-0.02em] text-[#222222]">
            No active internship yet
          </h2>
          <p className="mt-2 max-w-[56ch] text-[14.5px] text-[#6B655F]">
            You can hold one active internship at a time. Choose a field and
            duration to begin. Joining is free—certificate fees start at ₹199
            and are paid only after all projects pass.
          </p>
          <Link
            href="/internships"
            className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#FF7448] px-6 py-2.5 text-[14px] font-semibold text-[#222222] transition-colors hover:bg-[#E85C30] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#222222]"
          >
            <span>Explore internships</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </section>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <header className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-[28px] leading-[1.15] font-semibold tracking-[-0.03em] text-[#222222] sm:text-[34px]">
            {enrollment.domainName}{" "}
            <span className="font-accent font-normal italic text-[#FF7448]">
              track
            </span>
          </h1>
          <p className="mt-1 text-[14.5px] text-[#6B655F]">
            {enrollment.planDays}-day {enrollment.planTierName} plan ·{" "}
            {formatInr(enrollment.planPriceInr)} certificate fee after passing
          </p>
        </div>

        <EnrollmentStatusPill
          state={derived.primaryState}
          label={derived.stateLabel}
        />
      </header>

      {derived.timeline && <TimelineDimension timeline={derived.timeline} />}

      <BuildSheetJourney enrollment={enrollment} derived={derived} />
    </div>
  );
}
