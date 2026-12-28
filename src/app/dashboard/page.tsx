"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  CalendarClock,
  CheckCircle2,
  FileText,
  Lock,
} from "lucide-react";
import { formatInr } from "@/content/plans";
import { formatDisplayDate } from "@/lib/dates";
import { useDashboard } from "@/components/dashboard/dashboard-provider";
import {
  EnrollmentStatusPill,
  ProjectStatusPill,
} from "@/components/dashboard/status-badge";
import {
  DashboardErrorPanel,
  DashboardLoadingSkeleton,
} from "@/components/dashboard/dashboard-feedback";
import { cn } from "@/lib/utils";

function formatShortDate(iso: string): string {
  const [, m, d] = iso.split("-").map(Number);
  const months = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];
  return `${d} ${months[m - 1]}`;
}

export default function DashboardOverviewPage() {
  const { isLoading, errorMessage, retryLoad, enrollment, derived, profile } =
    useDashboard();

  if (isLoading) return <DashboardLoadingSkeleton />;
  if (errorMessage) {
    return <DashboardErrorPanel message={errorMessage} onRetry={retryLoad} />;
  }

  const firstName = profile.fullName.split(" ")[0] || profile.fullName;
  const projectPct =
    derived.totalProjects > 0
      ? Math.round((derived.passedCount / derived.totalProjects) * 100)
      : 0;
  const daysPct = derived.timeline
    ? Math.min(
        100,
        Math.round((derived.timeline.daysElapsed / derived.timeline.totalDays) * 100)
      )
    : 0;

  return (
    <div className="space-y-5">
      {/* Calm Welcome Header */}
      <header className="flex flex-wrap items-end justify-between gap-3 pb-1">
        <div>
          <h1 className="text-[28px] leading-[1.15] font-semibold tracking-[-0.03em] text-[#222222] sm:text-[34px]">
            Welcome,{" "}
            <span className="font-accent font-normal italic text-[#FF7448]">
              {firstName}
            </span>
          </h1>
          <p className="mt-1 text-[14.5px] text-[#6B655F]">
            {enrollment
              ? `${enrollment.domainName} · ${enrollment.planDays}-day ${enrollment.planTierName} plan`
              : "No active internship right now — your slot is free."}
          </p>
        </div>

        <EnrollmentStatusPill
          state={derived.primaryState}
          label={derived.stateLabel}
        />
      </header>

      {/* Primary Tinted Hero Action Card (Eye goes straight here) */}
      <section
        aria-label="Primary next step"
        className="rounded-[16px] border border-[#FF7448]/35 bg-[#FFE4D8]/40 p-5 sm:p-6"
      >
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
          <div className="min-w-0 space-y-1.5">
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#C9471E]">
              {derived.nextAction.eyebrow}
            </p>
            <h2 className="text-[22px] leading-[1.2] font-semibold tracking-[-0.02em] text-[#222222] sm:text-[26px]">
              {derived.nextAction.title}
            </h2>
            <p className="max-w-[66ch] text-[14px] leading-relaxed text-[#4E4944]">
              {derived.nextAction.description}
            </p>
          </div>

          <Link
            href={derived.nextAction.ctaHref}
            className="inline-flex shrink-0 items-center justify-center gap-2 self-start rounded-full bg-[#FF7448] px-5 py-2.5 text-[13.5px] font-semibold text-[#222222] transition-colors hover:bg-[#E85C30] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#222222]"
          >
            <span>{derived.nextAction.ctaLabel}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        {/* Dual Inline Progress Bars */}
        {enrollment && derived.timeline && (
          <div className="mt-5 grid gap-4 border-t border-[#FF7448]/20 pt-4 sm:grid-cols-2">
            <div>
              <div className="flex items-baseline justify-between gap-2 text-[12px]">
                <span className="font-medium text-[#222222]">
                  Project progress
                </span>
                <span className="font-mono text-[#6B655F]">
                  {derived.passedCount}/{derived.totalProjects} passed
                </span>
              </div>
              <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-white/80">
                <div
                  className="h-full rounded-full bg-[#5468C4] transition-all duration-300"
                  style={{ width: `${projectPct}%` }}
                />
              </div>
            </div>

            <div>
              <div className="flex items-baseline justify-between gap-2 text-[12px]">
                <span className="font-medium text-[#222222]">
                  Timeline progress
                </span>
                <span className="font-mono text-[#6B655F]">
                  {derived.timeline.isBeforeStart
                    ? `Starts ${formatShortDate(derived.timeline.startDate)}`
                    : `Day ${derived.timeline.daysElapsed}/${derived.timeline.totalDays} · ${derived.timeline.isInGracePeriod ? `${derived.timeline.graceDaysRemaining}d grace left` : "IST"}`}
                </span>
              </div>
              <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-white/80">
                <div
                  className={cn(
                    "h-full rounded-full transition-all duration-300",
                    derived.timeline.isInGracePeriod
                      ? "bg-[#D9A441]"
                      : "bg-[#FF7448]"
                  )}
                  style={{ width: `${daysPct}%` }}
                />
              </div>
            </div>
          </div>
        )}
      </section>

      {/* Contextual Quick-Access Strip (Offer letter / Active project / Certificate) */}
      {enrollment && (
        <section
          aria-label="Current milestone shortcut"
          className="flex flex-wrap items-center justify-between gap-4 rounded-[14px] border border-[#E4DED7] bg-white px-5 py-4"
        >
          <div className="flex min-w-0 items-center gap-3.5">
            <span
              className={cn(
                "flex h-9 w-9 shrink-0 items-center justify-center rounded-full border",
                derived.canDownloadCertificate
                  ? "border-[#5A8A6B]/30 bg-[#5A8A6B]/12 text-[#2F6141]"
                  : "border-[#5468C4]/25 bg-[#E8EFFF] text-[#39428F]"
              )}
            >
              {derived.canDownloadCertificate ? (
                <Award className="h-4.5 w-4.5" aria-hidden="true" />
              ) : (
                <FileText className="h-4.5 w-4.5" aria-hidden="true" />
              )}
            </span>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <p className="text-[14.5px] font-semibold text-[#222222]">
                  {derived.canDownloadCertificate
                    ? "Your certificate is ready to download"
                    : derived.canOpenPayment
                    ? `Certificate fee: ${formatInr(enrollment.planPriceInr)} (no deadline)`
                    : !derived.onboardingComplete
                    ? "Offer letter & enrollment receipt"
                    : derived.activeProject
                    ? `Up next: ${derived.activeProject.project.title}`
                    : "Offer letter confirmed"}
                </p>
                <span
                  className={cn(
                    "rounded-full px-2 py-0.5 text-[11px] font-medium",
                    derived.canDownloadCertificate
                      ? "bg-[#5A8A6B]/14 text-[#2F6141]"
                      : derived.onboardingComplete
                      ? "bg-[#E8EFFF] text-[#39428F]"
                      : "bg-[#D9A441]/16 text-[#8A6214]"
                  )}
                >
                  {derived.canDownloadCertificate
                    ? "Ready"
                    : derived.canOpenPayment
                    ? derived.paymentStatus === "paid"
                      ? "Paid"
                      : "Open"
                    : derived.onboardingComplete
                    ? "Confirmed"
                    : "Pending"}
                </span>
              </div>
              <p className="truncate font-mono text-[12px] text-[#6B655F]">
                {derived.canDownloadCertificate
                  ? `Certificate ID ${enrollment.certificate?.id ?? "issued"}`
                  : derived.onboardingComplete && derived.activeProject
                  ? `${derived.activeProject.project.code} · ${derived.activeProject.project.tierName} tier`
                  : `Ref ${enrollment.offerLetterRef} · Starts ${formatShortDate(enrollment.startDate)}`}
              </p>
            </div>
          </div>

          <Link
            href={
              derived.canOpenPayment
                ? `/dashboard/certificates/${enrollment.id}`
                : derived.activeProject && derived.onboardingComplete
                ? `/dashboard/internship/${enrollment.id}/projects/${derived.activeProject.project.id}`
                : "/dashboard/internship"
            }
            className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#E4DED7] bg-[#FFF9F6] px-4 py-2 text-[13px] font-medium text-[#222222] transition-colors hover:border-[#5468C4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5468C4]"
          >
            <span>
              {derived.canDownloadCertificate
                ? "Open certificate"
                : derived.canOpenPayment
                ? "View payment"
                : derived.activeProject && derived.onboardingComplete
                ? "View brief"
                : "View offer letter"}
            </span>
            <ArrowRight className="h-3.5 w-3.5 text-[#5468C4]" aria-hidden="true" />
          </Link>
        </section>
      )}

      {/* 3-Column Bold Glance Strip */}
      {enrollment && derived.timeline && (
        <section
          aria-label="Key metrics at a glance"
          className="grid gap-4 sm:grid-cols-3"
        >
          <div className="rounded-[14px] border border-[#E4DED7] bg-white p-5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#6B655F]">
              Current window
            </p>
            <p className="mt-2 text-[28px] leading-none font-semibold tracking-[-0.03em] text-[#222222]">
              {derived.timeline.isBeforeStart
                ? `Starts ${formatShortDate(derived.timeline.startDate)}`
                : derived.timeline.isAfterGrace
                ? "Closed"
                : derived.timeline.isInGracePeriod
                ? `${derived.timeline.graceDaysRemaining}d grace`
                : `Day ${derived.timeline.daysElapsed}`}
            </p>
            <p className="mt-2 text-[12.5px] text-[#6B655F]">
              Ends {formatShortDate(derived.timeline.endDate)} · +3d grace window
            </p>
          </div>

          <div className="rounded-[14px] border border-[#E4DED7] bg-white p-5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#6B655F]">
              Projects passed
            </p>
            <p className="mt-2 font-mono text-[28px] leading-none font-semibold tracking-[-0.03em] text-[#222222]">
              {derived.passedCount}/{derived.totalProjects}
            </p>
            <p className="mt-2 truncate text-[12.5px] text-[#6B655F]">
              {derived.activeProject
                ? `Next: ${derived.activeProject.project.code}`
                : "All modules passed"}
            </p>
          </div>

          <div className="rounded-[14px] border border-[#E4DED7] bg-white p-5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#6B655F]">
              Certificate fee
            </p>
            <p className="mt-2 font-mono text-[28px] leading-none font-semibold tracking-[-0.03em] text-[#222222]">
              {formatInr(enrollment.planPriceInr)}
            </p>
            <p className="mt-2 text-[12.5px] text-[#6B655F]">
              {derived.paymentStatus === "paid"
                ? "Paid · no balance owed"
                : derived.canOpenPayment
                ? "Due now · no deadline"
                : "Pay only after passing"}
            </p>
          </div>
        </section>
      )}

      {/* 3-Column Operational Detail Row */}
      {enrollment && (
        <section className="grid gap-4 lg:grid-cols-3">
          {/* Modules quick list */}
          <div className="flex flex-col rounded-[14px] border border-[#E4DED7] bg-white p-5 lg:col-span-1">
            <div className="flex items-center justify-between gap-2">
              <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#6B655F]">
                Modules
              </p>
              <span className="rounded-md bg-[#F6F1EC] px-2 py-0.5 font-mono text-[11px] font-semibold text-[#222222]">
                {derived.totalProjects}
              </span>
            </div>

            <div className="mt-3 space-y-2">
              {derived.projects.slice(0, 3).map((dp) => (
                <Link
                  key={dp.project.id}
                  href={`/dashboard/internship/${enrollment.id}/projects/${dp.project.id}`}
                  className="block rounded-[10px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5468C4]"
                >
                  <div className="flex items-center justify-between gap-2 rounded-[10px] border border-[#E4DED7] bg-[#FFF9F6] px-3 py-2.5 transition-colors hover:border-[#5468C4]/50">
                    <div className="min-w-0">
                      <p className="font-mono text-[10.5px] font-semibold text-[#5468C4]">
                        P0{dp.project.order} · {dp.project.code}
                      </p>
                      <p className="truncate text-[13px] font-medium text-[#222222]">
                        {dp.project.title}
                      </p>
                    </div>
                    <ProjectStatusPill status={dp.derivedStatus} />
                  </div>
                </Link>
              ))}
            </div>

            <Link
              href="/dashboard/internship"
              className="mt-auto inline-flex items-center gap-1 pt-4 text-[13px] font-medium text-[#5468C4] hover:underline"
            >
              <span>View all modules</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          {/* Certificate card */}
          <div className="flex flex-col rounded-[14px] border border-[#E4DED7] bg-white p-5">
            <div className="flex items-center justify-between gap-2">
              <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#6B655F]">
                Certificate
              </p>
              <span
                className={cn(
                  "inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-medium",
                  derived.canDownloadCertificate
                    ? "bg-[#5A8A6B]/14 text-[#2F6141]"
                    : derived.canOpenPayment
                    ? "bg-[#FFE4D8] text-[#C9471E]"
                    : "bg-[#F6F1EC] text-[#6B655F]"
                )}
              >
                {derived.canDownloadCertificate ? (
                  <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                ) : (
                  <Lock className="h-3 w-3" aria-hidden="true" />
                )}
                <span>
                  {derived.canDownloadCertificate
                    ? "Ready"
                    : derived.paymentStatus === "paid"
                    ? "Waiting"
                    : derived.canOpenPayment
                    ? "Payment due"
                    : "Locked"}
                </span>
              </span>
            </div>

            <h3 className="mt-3 text-[17px] font-semibold text-[#222222]">
              {derived.canDownloadCertificate
                ? "Download & verify online"
                : derived.paymentStatus === "paid"
                ? `Unlocks ${formatDisplayDate(enrollment.endDate)}`
                : derived.canOpenPayment
                ? `Pay ${formatInr(enrollment.planPriceInr)} to unlock`
                : "Pass all projects first"}
            </h3>
            <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#6B655F]">
              Certificates unlock when all projects pass, payment is complete,
              and your end date arrives.
            </p>

            <Link
              href={`/dashboard/certificates${derived.canOpenPayment ? `/${enrollment.id}` : ""}`}
              className="mt-auto inline-flex items-center gap-1 pt-4 text-[13px] font-medium text-[#5468C4] hover:underline"
            >
              <span>Open certificates</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          {/* Key Dates card */}
          <div className="flex flex-col rounded-[14px] border border-[#E4DED7] bg-white p-5">
            <div className="flex items-center justify-between gap-2">
              <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#6B655F]">
                Key dates · IST
              </p>
              <CalendarClock
                className="h-4 w-4 text-[#5468C4]"
                aria-hidden="true"
              />
            </div>

            {derived.timeline && (
              <dl className="mt-3 space-y-2.5 text-[13px]">
                <div className="flex items-center justify-between gap-2 rounded-[8px] bg-[#F8F5F1] px-3 py-2">
                  <dt className="text-[#6B655F]">Start date</dt>
                  <dd className="font-mono font-medium text-[#222222]">
                    {formatDisplayDate(derived.timeline.startDate)}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-2 rounded-[8px] bg-[#F8F5F1] px-3 py-2">
                  <dt className="text-[#6B655F]">End date</dt>
                  <dd className="font-mono font-medium text-[#222222]">
                    {formatDisplayDate(derived.timeline.endDate)}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-2 rounded-[8px] bg-[#D9A441]/12 px-3 py-2">
                  <dt className="font-medium text-[#222222]">Final submit</dt>
                  <dd className="font-mono font-semibold text-[#222222]">
                    {formatShortDate(derived.timeline.finalSubmissionDate)}, 23:59
                  </dd>
                </div>
              </dl>
            )}
          </div>
        </section>
      )}
    </div>
  );
}
