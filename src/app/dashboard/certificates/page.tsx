"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Award, CheckCircle2, CreditCard, Lock } from "lucide-react";
import { formatInr } from "@/content/plans";
import { formatDisplayDate } from "@/lib/dates";
import { useDashboard } from "@/components/dashboard/dashboard-provider";
import {
  DashboardErrorPanel,
  DashboardLoadingSkeleton,
} from "@/components/dashboard/dashboard-feedback";

export default function DashboardCertificatesPage() {
  const { isLoading, errorMessage, retryLoad, enrollment, derived } =
    useDashboard();

  if (isLoading) return <DashboardLoadingSkeleton />;
  if (errorMessage) {
    return <DashboardErrorPanel message={errorMessage} onRetry={retryLoad} />;
  }

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-[28px] leading-[1.15] font-semibold tracking-[-0.03em] text-[#222222] sm:text-[34px]">
          Verified{" "}
          <span className="font-accent font-normal italic text-[#FF7448]">
            certificates
          </span>
        </h1>
        <p className="mt-1 text-[14.5px] text-[#6B655F]">
          Unlocked when all projects pass, payment is complete, and the end date
          has arrived.
        </p>
      </header>

      {/* Current Enrollment Certificate Card */}
      {enrollment && (
        <section aria-label="Current internship certificate" className="rounded-[16px] border border-[#E4DED7] bg-white p-5 sm:p-6">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="space-y-1">
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#5468C4]">
                Current Enrollment
              </p>
              <h2 className="text-[20px] font-semibold tracking-[-0.02em] text-[#222222]">
                {enrollment.domainName} ({enrollment.planTierName})
              </h2>
              <p className="text-[13.5px] text-[#6B655F]">
                {derived.canDownloadCertificate
                  ? `Issued ${formatDisplayDate(enrollment.endDate)} · ready to download.`
                  : derived.paymentStatus === "paid"
                  ? `Paid — releases automatically on ${formatDisplayDate(enrollment.endDate)}.`
                  : derived.canOpenPayment
                  ? `All projects passed — pay ${formatInr(enrollment.planPriceInr)} with no deadline.`
                  : `Pass all ${derived.totalProjects} projects to open payment (${derived.passedCount}/${derived.totalProjects} passed).`}
              </p>
            </div>

            {derived.canDownloadCertificate ? (
              <Link
                href={`/dashboard/certificates/${enrollment.id}`}
                className="inline-flex items-center gap-2 rounded-full bg-[#FF7448] px-5 py-2.5 text-[13.5px] font-semibold text-[#222222] hover:bg-[#E85C30] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#222222]"
              >
                <Award className="h-4 w-4" aria-hidden="true" />
                <span>Open certificate</span>
              </Link>
            ) : derived.canOpenPayment ? (
              <Link
                href={`/dashboard/certificates/${enrollment.id}`}
                className="inline-flex items-center gap-2 rounded-full bg-[#FF7448] px-5 py-2.5 text-[13.5px] font-semibold text-[#222222] hover:bg-[#E85C30] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#222222]"
              >
                <CreditCard className="h-4 w-4" aria-hidden="true" />
                <span>
                  {derived.paymentStatus === "paid"
                    ? "View schedule"
                    : `Pay ${formatInr(enrollment.planPriceInr)}`}
                </span>
              </Link>
            ) : (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E4DED7] bg-[#F8F5F1] px-3 py-1.5 text-[12px] font-medium text-[#6B655F]">
                <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Locked</span>
              </span>
            )}
          </div>

          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            <div className="rounded-[10px] border border-[#E4DED7] bg-[#F8F5F1] px-4 py-3">
              <p className="text-[10.5px] font-semibold uppercase tracking-[0.1em] text-[#6B655F]">
                Fee
              </p>
              <p className="mt-1 font-mono text-[14px] font-semibold text-[#222222]">
                {formatInr(enrollment.planPriceInr)}
              </p>
            </div>
            <div className="rounded-[10px] border border-[#E4DED7] bg-[#F8F5F1] px-4 py-3">
              <p className="text-[10.5px] font-semibold uppercase tracking-[0.1em] text-[#6B655F]">
                Projects
              </p>
              <p className="mt-1 font-mono text-[14px] font-semibold text-[#222222]">
                {derived.passedCount}/{derived.totalProjects} passed
              </p>
            </div>
            <div className="rounded-[10px] border border-[#E4DED7] bg-[#F8F5F1] px-4 py-3">
              <p className="text-[10.5px] font-semibold uppercase tracking-[0.1em] text-[#6B655F]">
                Release date
              </p>
              <p className="mt-1 font-mono text-[14px] font-semibold text-[#222222]">
                {formatDisplayDate(enrollment.endDate)}
              </p>
            </div>
          </div>
        </section>
      )}

      {/* Issued Certificates (real DB records only) */}
      <section aria-label="Issued certificates" className="space-y-3">
        <h2 className="text-[18px] font-semibold tracking-[-0.02em] text-[#222222]">
          Issued certificates
        </h2>
        {enrollment?.certificate ? (
          <div className="grid gap-4 md:grid-cols-2">
            <article className="flex flex-col rounded-[16px] border border-[#E4DED7] bg-white p-5">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1 rounded-full bg-[#5A8A6B]/14 px-2.5 py-0.5 text-[11px] font-medium text-[#2F6141]">
                  <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                  <span>Issued</span>
                </span>
                <span className="font-mono text-[11.5px] text-[#6B655F]">
                  {enrollment.certificate.id}
                </span>
              </div>
              <h3 className="mt-3 text-[18px] font-semibold tracking-[-0.02em] text-[#222222]">
                {enrollment.certificate.domainName} · {enrollment.certificate.durationDays} days
              </h3>
              <p className="mt-1 text-[13px] text-[#6B655F]">
                {enrollment.certificate.tierName} tier · Issued {formatDisplayDate(enrollment.certificate.issueDate)}
              </p>
              <Link
                href={`/verify/${enrollment.certificate.id}`}
                className="mt-4 inline-flex w-fit items-center gap-1.5 rounded-full border border-[#E4DED7] bg-[#FFF9F6] px-4 py-2 text-[13px] font-medium text-[#222222] transition-colors hover:border-[#5468C4]"
              >
                <span>Verify record</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </article>
          </div>
        ) : (
          <div className="rounded-[16px] border border-[#E4DED7] bg-white p-6 text-sm text-[#6B655F]">
            No certificates have been issued yet. Your certificate will appear here once all required projects pass, payment is complete, and your end date arrives.
          </div>
        )}
      </section>
    </div>
  );
}
