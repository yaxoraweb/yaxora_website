"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  CheckCircle2,
  CreditCard,
  ExternalLink,
  FileText,
  Lock,
} from "lucide-react";
import { formatInr } from "@/content/plans";
import { formatDisplayDate } from "@/lib/dates";
import type {
  DerivedEnrollmentState,
  DerivedProjectStatus,
  EnrollmentData,
} from "@/lib/dashboard/types";
import { ProjectStatusPill } from "@/components/dashboard/status-badge";
import { LinkedInShare } from "@/components/dashboard/linkedin-share";
import { cn } from "@/lib/utils";

function dotColorForProject(status: DerivedProjectStatus): string {
  switch (status) {
    case "passed":
      return "bg-[#5A8A6B]";
    case "open":
      return "bg-[#FF7448]";
    case "under_evaluation":
      return "bg-[#5468C4]";
    case "needs_changes":
      return "bg-[#D9A441]";
    case "closed":
      return "bg-[#B23A2E]";
    default:
      return "bg-[#C9C1B8]";
  }
}

/**
 * Internship section flow in the exact requested order:
 * 1. Offer letter
 * 2. LinkedIn post (optional, never blocks anything)
 * 3. Projects 1 and next (each with its own starter repo & full details link)
 * 4. Payment & certificate
 * 5. Certificate module
 */
export function BuildSheetJourney({
  enrollment,
  derived,
}: {
  enrollment: EnrollmentData;
  derived: DerivedEnrollmentState;
}) {
  const priceLabel = formatInr(enrollment.planPriceInr);

  return (
    <div className="space-y-6">
      {/* 1. OFFER LETTER */}
      <section
        aria-label="Step 1: Offer letter"
        className="rounded-[16px] border border-[#E4DED7] bg-white p-5 sm:p-6"
      >
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
          <div className="space-y-1">
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#5468C4]">
              01 · Offer Letter
            </p>
            <h2 className="text-[20px] font-semibold tracking-[-0.02em] text-[#222222] sm:text-[22px]">
              {derived.onboardingComplete
                ? "Your offer letter is ready"
                : "Offer letter pending confirmation"}
            </h2>
            <p className="max-w-[64ch] text-[14px] text-[#6B655F]">
              {derived.onboardingComplete
                ? `Enrollment ${enrollment.referenceCode} is confirmed for ${enrollment.domainName} (${enrollment.planDays}-day ${enrollment.planTierName} plan).`
                : `We received registration ${enrollment.referenceCode}. Your offer letter will be ready as soon as your enrollment is confirmed.`}
            </p>
          </div>

          <span
            className={cn(
              "inline-flex shrink-0 items-center gap-1.5 self-start rounded-full border px-3 py-1 text-[12px] font-medium",
              derived.onboardingComplete
                ? "border-[#5A8A6B]/35 bg-[#5A8A6B]/12 text-[#2F6141]"
                : "border-[#D9A441]/45 bg-[#D9A441]/14 text-[#8A6214]"
            )}
          >
            <FileText className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{derived.onboardingComplete ? "Confirmed" : "Pending"}</span>
          </span>
        </div>

        <dl className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-[10px] border border-[#E4DED7] bg-[#F8F5F1] px-4 py-3">
            <dt className="text-[10.5px] font-semibold uppercase tracking-[0.1em] text-[#6B655F]">
              Offer letter ref
            </dt>
            <dd className="mt-1 font-mono text-[13px] font-medium text-[#222222]">
              {enrollment.offerLetterRef}
            </dd>
          </div>
          <div className="rounded-[10px] border border-[#E4DED7] bg-[#F8F5F1] px-4 py-3">
            <dt className="text-[10.5px] font-semibold uppercase tracking-[0.1em] text-[#6B655F]">
              Start date
            </dt>
            <dd className="mt-1 font-mono text-[13px] font-medium text-[#222222]">
              {formatDisplayDate(enrollment.startDate)}
            </dd>
          </div>
          <div className="rounded-[10px] border border-[#E4DED7] bg-[#F8F5F1] px-4 py-3">
            <dt className="text-[10.5px] font-semibold uppercase tracking-[0.1em] text-[#6B655F]">
              End date
            </dt>
            <dd className="mt-1 font-mono text-[13px] font-medium text-[#222222]">
              {formatDisplayDate(enrollment.endDate)}
            </dd>
          </div>
          <div className="rounded-[10px] border border-[#D9A441]/35 bg-[#D9A441]/10 px-4 py-3">
            <dt className="text-[10.5px] font-semibold uppercase tracking-[0.1em] text-[#6B655F]">
              Final submission
            </dt>
            <dd className="mt-1 font-mono text-[13px] font-semibold text-[#222222]">
              {derived.timeline
                ? `${formatDisplayDate(derived.timeline.finalSubmissionDate)}, 23:59`
                : formatDisplayDate(enrollment.endDate)}
            </dd>
          </div>
        </dl>
      </section>

      {/* 2. LINKEDIN POST (OPTIONAL) — eyebrow inside card, exact same left edge */}
      <section aria-label="Step 2: LinkedIn post">
        <LinkedInShare
          eyebrow="02 · LinkedIn Post"
          domainName={enrollment.domainName}
          durationDays={enrollment.planDays}
          certificateId={enrollment.certificate?.id}
        />
      </section>

      {/* 3. PROJECTS — separate card per project, heading aligned to exact same x-offset */}
      <section aria-label="Step 3: Project modules" className="space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-3 px-5 sm:px-6">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#5468C4]">
              03 · Projects
            </p>
            <h2 className="mt-0.5 text-[20px] font-semibold tracking-[-0.02em] text-[#222222]">
              Project modules
            </h2>
            <p className="mt-0.5 text-[13.5px] text-[#6B655F]">
              Each project comes with its own starter repository. Briefs are
              open to read anytime; submissions unlock one by one.
            </p>
          </div>
          <span className="rounded-full border border-[#5468C4]/25 bg-[#E8EFFF] px-3 py-1 font-mono text-[12px] font-semibold text-[#39428F]">
            {derived.passedCount}/{derived.totalProjects} passed
          </span>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {derived.projects.map((dp) => {
            const isLocked = dp.derivedStatus === "locked";
            const isPassed = dp.derivedStatus === "passed";
            const projectHref = `/dashboard/internship/${enrollment.id}/projects/${dp.project.id}`;

            return (
              <article
                key={dp.project.id}
                className={cn(
                  "flex flex-col rounded-[16px] border p-5 transition-colors",
                  isLocked
                    ? "border-dashed border-[#D3CBC2] bg-white"
                    : isPassed
                    ? "border-[#5A8A6B]/40 bg-white"
                    : "border-[#E4DED7] bg-white hover:border-[#5468C4]/50"
                )}
              >
                {/* Header Row: Theme chip + code + status pill + dot */}
                <div className="flex items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={cn(
                        "inline-flex items-center rounded-[6px] px-2 py-0.5 font-mono text-[11px] font-semibold",
                        isPassed
                          ? "bg-[#5A8A6B] text-white"
                          : isLocked
                          ? "bg-[#E4DED7] text-[#6B655F]"
                          : "bg-[#222222] text-white"
                      )}
                    >
                      P0{dp.project.order}
                    </span>
                    <span className="font-mono text-[12px] font-medium text-[#6B655F]">
                      {dp.project.code}
                    </span>
                    <ProjectStatusPill status={dp.derivedStatus} />
                  </div>
                  <span
                    aria-hidden="true"
                    className={cn(
                      "h-2.5 w-2.5 shrink-0 rounded-full",
                      dotColorForProject(dp.derivedStatus)
                    )}
                  />
                </div>

                {/* Title & Overview */}
                <div className="mt-3.5 flex-1">
                  <h3 className="text-[19px] leading-[1.25] font-semibold tracking-[-0.02em] text-[#222222]">
                    {dp.project.title}
                  </h3>
                  <p className="mt-1.5 line-clamp-2 text-[13.5px] leading-relaxed text-[#6B655F]">
                    {dp.project.overview}
                  </p>
                </div>

                {/* Inset Micro-Stats Row */}
                <div className="mt-4 grid grid-cols-3 gap-2">
                  <div className="rounded-[10px] border border-[#E4DED7] bg-[#F8F5F1] px-3 py-2.5 text-center">
                    <p className="text-[13px] font-semibold text-[#222222]">
                      Tier {dp.project.tierOrder}
                    </p>
                    <p className="mt-0.5 text-[11px] text-[#6B655F]">
                      {dp.project.tierName}
                    </p>
                  </div>
                  <div className="rounded-[10px] border border-[#E4DED7] bg-[#F8F5F1] px-3 py-2.5 text-center">
                    <p className="text-[13px] font-semibold text-[#222222]">
                      {dp.project.requirements.length}
                    </p>
                    <p className="mt-0.5 text-[11px] text-[#6B655F]">
                      requirements
                    </p>
                  </div>
                  <div className="rounded-[10px] border border-[#E4DED7] bg-[#F8F5F1] px-3 py-2.5 text-center">
                    <p className="text-[13px] font-semibold text-[#222222]">
                      {dp.project.cumulativeStack.length}
                    </p>
                    <p className="mt-0.5 text-[11px] text-[#6B655F]">
                      stack items
                    </p>
                  </div>
                </div>

                {/* Per-Project Starter Repo Row */}
                <div className="mt-3 flex items-center justify-between gap-2 rounded-[10px] border border-[#E4DED7] bg-[#FFF9F6] px-3 py-2 text-[12px]">
                  <span className="font-medium text-[#6B655F]">
                    Starter repo
                  </span>
                  <a
                    href={dp.project.starterRepoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-w-0 items-center gap-1 font-mono text-[11.5px] text-[#5468C4] hover:underline"
                  >
                    <span className="truncate">
                      {dp.project.code.toLowerCase()}
                    </span>
                    <ExternalLink
                      className="h-3 w-3 shrink-0"
                      aria-hidden="true"
                    />
                  </a>
                </div>

                {/* Footer Row: Always allows viewing project details */}
                <div className="mt-4 flex items-center justify-between gap-3 border-t border-[#E4DED7] pt-3.5">
                  <p className="min-w-0 truncate text-[12px] text-[#6B655F]">
                    {isLocked ? (
                      <span className="inline-flex items-center gap-1.5">
                        <Lock
                          className="h-3.5 w-3.5 shrink-0"
                          aria-hidden="true"
                        />
                        <span className="truncate">{dp.unlockReason}</span>
                      </span>
                    ) : (
                      dp.unlockReason
                    )}
                  </p>

                  <Link
                    href={projectHref}
                    className={cn(
                      "inline-flex shrink-0 items-center gap-1.5 rounded-full px-4 py-2 text-[13px] font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2",
                      isPassed || isLocked
                        ? "border border-[#E4DED7] bg-[#FFF9F6] text-[#222222] hover:border-[#5468C4] focus-visible:outline-[#5468C4]"
                        : "bg-[#FF7448] text-[#222222] hover:bg-[#E85C30] focus-visible:outline-[#222222]"
                    )}
                  >
                    <span>
                      {isLocked
                        ? "View details"
                        : isPassed
                        ? "Review"
                        : dp.derivedStatus === "needs_changes"
                        ? "Fix"
                        : dp.derivedStatus === "under_evaluation"
                        ? "Status"
                        : "Open brief"}
                    </span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* 4 & 5. PAYMENT & CERTIFICATE (side-by-side, balanced) */}
      <div className="grid gap-4 md:grid-cols-2">
        {/* 4. PAYMENT */}
        <section
          aria-label="Step 4: Certificate payment"
          className="flex flex-col rounded-[16px] border border-[#E4DED7] bg-white p-5 sm:p-6"
        >
          <div className="flex items-center justify-between gap-2">
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#5468C4]">
              04 · Payment
            </p>
            {derived.paymentStatus === "paid" ? (
              <span className="inline-flex items-center gap-1 rounded-full bg-[#5A8A6B]/12 px-2.5 py-0.5 text-[11px] font-medium text-[#2F6141]">
                <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                <span>Paid</span>
              </span>
            ) : derived.canOpenPayment ? (
              <span className="inline-flex items-center gap-1 rounded-full bg-[#FFE4D8] px-2.5 py-0.5 text-[11px] font-medium text-[#C9471E]">
                <CreditCard className="h-3 w-3" aria-hidden="true" />
                <span>Open</span>
              </span>
            ) : (
              <span className="inline-flex items-center gap-1 rounded-full bg-[#F8F5F1] px-2.5 py-0.5 text-[11px] font-medium text-[#6B655F]">
                <Lock className="h-3 w-3" aria-hidden="true" />
                <span>Locked</span>
              </span>
            )}
          </div>

          <h2 className="mt-2.5 text-[20px] font-semibold tracking-[-0.02em] text-[#222222]">
            {derived.paymentStatus === "paid"
              ? `${priceLabel} confirmed`
              : `${priceLabel} certificate fee`}
          </h2>
          <p className="mt-1.5 flex-1 text-[13.5px] leading-relaxed text-[#6B655F]">
            {derived.paymentStatus === "paid"
              ? "Your certificate fee is paid. No balance remains."
              : derived.canOpenPayment
              ? "All projects passed. Pay whenever you are ready—there is no deadline."
              : `No upfront fee. Opens once all ${derived.totalProjects} projects pass, with no payment deadline.`}
          </p>

          <div className="mt-4 border-t border-[#E4DED7] pt-3.5">
            {derived.canOpenPayment && derived.paymentStatus !== "paid" ? (
              <Link
                href={`/dashboard/certificates/${enrollment.id}`}
                className="inline-flex items-center gap-2 rounded-full bg-[#FF7448] px-4 py-2 text-[13px] font-semibold text-[#222222] transition-colors hover:bg-[#E85C30] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#222222]"
              >
                <CreditCard className="h-3.5 w-3.5" aria-hidden="true" />
                <span>
                  {derived.paymentStatus === "failed"
                    ? `Retry ${priceLabel}`
                    : `Pay ${priceLabel}`}
                </span>
              </Link>
            ) : (
              <p className="font-mono text-[11.5px] text-[#6B655F]">
                {derived.paymentStatus === "paid"
                  ? `Ref ${enrollment.paymentReference ?? "confirmed"}`
                  : `${derived.passedCount}/${derived.totalProjects} projects passed`}
              </p>
            )}
          </div>
        </section>

        {/* 5. CERTIFICATE MODULE */}
        <section
          aria-label="Step 5: Certificate module"
          className={cn(
            "flex flex-col rounded-[16px] border p-5 sm:p-6",
            derived.canDownloadCertificate
              ? "border-[#5A8A6B]/45 bg-white"
              : "border-dashed border-[#D3CBC2] bg-[#FCF9F6]"
          )}
        >
          <div className="flex items-center justify-between gap-2">
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#5468C4]">
              05 · Certificate
            </p>
            <span
              className={cn(
                "inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-medium",
                derived.canDownloadCertificate
                  ? "bg-[#5A8A6B]/12 text-[#2F6141]"
                  : "bg-[#F8F5F1] text-[#6B655F]"
              )}
            >
              {derived.canDownloadCertificate ? (
                <Award className="h-3 w-3" aria-hidden="true" />
              ) : (
                <Lock className="h-3 w-3" aria-hidden="true" />
              )}
              <span>
                {derived.canDownloadCertificate
                  ? "Ready"
                  : derived.paymentStatus === "paid"
                  ? "Waiting date"
                  : "Locked"}
              </span>
            </span>
          </div>

          <h2 className="mt-2.5 text-[20px] font-semibold tracking-[-0.02em] text-[#222222]">
            {derived.canDownloadCertificate
              ? "Ready to download"
              : `Releases ${formatDisplayDate(enrollment.endDate)}`}
          </h2>
          <p className="mt-1.5 flex-1 text-[13.5px] leading-relaxed text-[#6B655F]">
            {derived.canDownloadCertificate
              ? `Publicly verifiable ID ${enrollment.certificate?.id ?? ""} with scannable QR code.`
              : "Unlocks automatically when payment is complete and your end date arrives."}
          </p>

          <div className="mt-4 border-t border-[#E4DED7] pt-3.5">
            <Link
              href={`/dashboard/certificates${derived.canOpenPayment ? `/${enrollment.id}` : ""}`}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-[13px] font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2",
                derived.canDownloadCertificate
                  ? "bg-[#FF7448] text-[#222222] hover:bg-[#E85C30] focus-visible:outline-[#222222]"
                  : "border border-[#E4DED7] bg-white text-[#222222] hover:border-[#5468C4] focus-visible:outline-[#5468C4]"
              )}
            >
              <Award className="h-3.5 w-3.5" aria-hidden="true" />
              <span>
                {derived.canDownloadCertificate
                  ? "Open certificate"
                  : "View certificates"}
              </span>
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
