"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowLeft,
  Award,
  CheckCircle2,
  Clock,
  CreditCard,
  Download,
  Hourglass,
  Lock,
  PencilLine,
  QrCode,
  ShieldCheck,
  XCircle,
} from "lucide-react";
import { formatInr } from "@/content/plans";
import { formatDisplayDate } from "@/lib/dates";
import { useDashboard } from "@/components/dashboard/dashboard-provider";
import { CertificatePreview } from "@/components/verify/certificate-preview";
import { LinkedInShare } from "@/components/dashboard/linkedin-share";
import {
  DashboardErrorPanel,
  DashboardLoadingSkeleton,
} from "@/components/dashboard/dashboard-feedback";

export default function CertificatePaymentPage() {
  const {
    isLoading,
    errorMessage,
    retryLoad,
    enrollment,
    derived,
    profile,
    recordMockPaymentSuccess,
  } = useDashboard();
  const [processing, setProcessing] = useState(false);

  if (isLoading) return <DashboardLoadingSkeleton />;
  if (errorMessage) {
    return <DashboardErrorPanel message={errorMessage} onRetry={retryLoad} />;
  }

  if (!enrollment) {
    return (
      <div className="space-y-4">
        <Link
          href="/dashboard/certificates"
          className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#5468C4] hover:underline"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Back to certificates</span>
        </Link>
        <div className="rounded-[16px] border border-[#E4DED7] bg-white p-8">
          <p className="text-[15px] text-[#6B655F]">
            No active enrollment found for this certificate route.
          </p>
        </div>
      </div>
    );
  }

  const priceLabel = formatInr(enrollment.planPriceInr);

  function handleMockPay() {
    setProcessing(true);
    window.setTimeout(() => {
      recordMockPaymentSuccess();
      setProcessing(false);
    }, 650);
  }

  return (
    <div className="space-y-6">
      <Link
        href="/dashboard/certificates"
        className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#5468C4] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5468C4]"
      >
        <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
        <span>Back to certificates</span>
      </Link>

      <header className="space-y-1.5">
        <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#5468C4]">
          Certificate · {enrollment.referenceCode}
        </p>
        <h1 className="text-[28px] leading-[1.15] font-semibold tracking-[-0.03em] text-[#222222] sm:text-[36px]">
          {derived.canDownloadCertificate ? (
            <>
              Certificate{" "}
              <span className="font-accent font-normal italic text-[#FF7448]">
                ready.
              </span>
            </>
          ) : (
            <>
              Checkout &{" "}
              <span className="font-accent font-normal italic text-[#FF7448]">
                release.
              </span>
            </>
          )}
        </h1>
        <p className="max-w-[62ch] text-[14.5px] text-[#6B655F]">
          {enrollment.domainName} · {enrollment.planDays}-day{" "}
          {enrollment.planTierName} plan
        </p>
      </header>

      {/* CERTIFICATE READY VIEW */}
      {derived.canDownloadCertificate ? (
        <div className="space-y-6">
          <div className="rounded-[16px] border border-[#E4DED7] bg-white p-5 sm:p-7">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-[14px] font-medium text-[#222222]">
                <CheckCircle2
                  className="h-4 w-4 text-[#5A8A6B]"
                  aria-hidden="true"
                />
                <span>
                  Verified sample ·{" "}
                  <span className="font-mono">
                    {enrollment.certificate?.id ?? "YX-26-7K4M-9QXD"}
                  </span>
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-2 rounded-full bg-[#FF7448] px-5 py-2.5 text-[13.5px] font-semibold text-[#222222] hover:bg-[#E85C30] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#222222]"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>Print / Save PDF</span>
                </button>
                <Link
                  href={`/verify/${enrollment.certificate?.id ?? "YX-26-7K4M-9QXD"}`}
                  className="rounded-full border border-[#E4DED7] bg-[#FFF9F6] px-4 py-2.5 text-[13.5px] font-medium text-[#222222] hover:border-[#5468C4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5468C4]"
                >
                  Open public link
                </Link>
              </div>
            </div>

            <CertificatePreview
              certificate={{
                id: enrollment.certificate?.id ?? "YX-26-7K4M-9QXD",
                recipientName: profile.certificateName,
                domain: enrollment.domainName,
                duration: `${enrollment.planDays} days`,
                tier: enrollment.planTierName,
                startDate: formatDisplayDate(enrollment.startDate),
                endDate: formatDisplayDate(enrollment.endDate),
                issueDate: formatDisplayDate(
                  enrollment.certificate?.issueDate ?? enrollment.endDate
                ),
                isSampleData: true,
              }}
            />

            <p className="mt-4 flex items-center gap-2 text-[12.5px] text-[#6B655F]">
              <AlertTriangle
                className="h-3.5 w-3.5 shrink-0 text-[#D9A441]"
                aria-hidden="true"
              />
              <span>
                Sample certificate preview rendered on the frontend. No real
                payment was processed.
              </span>
            </p>
          </div>

          <LinkedInShare
            domainName={enrollment.domainName}
            durationDays={enrollment.planDays}
            certificateId={enrollment.certificate?.id ?? "YX-26-7K4M-9QXD"}
          />
        </div>
      ) : (
        /* RICH 2-COLUMN CHECKOUT & SUMMARY VIEW */
        <div className="grid gap-5 lg:grid-cols-12">
          {/* LEFT: Certificate name, passed projects recap, what's included */}
          <div className="space-y-4 lg:col-span-7">
            {/* Name on certificate */}
            <section className="rounded-[16px] border border-[#E4DED7] bg-white p-5 sm:p-6">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#5468C4]">
                    Recipient Name
                  </p>
                  <p className="mt-1.5 text-[22px] font-semibold tracking-[-0.02em] text-[#222222]">
                    {profile.certificateName}
                  </p>
                  <p className="mt-1 text-[13px] text-[#6B655F]">
                    Double-check spelling—this exact name will appear on your
                    verifiable certificate.
                  </p>
                </div>
                <Link
                  href="/dashboard/profile"
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#E4DED7] bg-[#FFF9F6] px-3.5 py-2 text-[12.5px] font-medium text-[#222222] transition-colors hover:border-[#5468C4]"
                >
                  <PencilLine className="h-3.5 w-3.5 text-[#5468C4]" aria-hidden="true" />
                  <span>Edit name</span>
                </Link>
              </div>
            </section>

            {/* Passed projects recap */}
            <section className="rounded-[16px] border border-[#E4DED7] bg-white p-5 sm:p-6">
              <div className="flex items-center justify-between gap-2">
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#5468C4]">
                  Projects Included
                </p>
                <span className="rounded-full bg-[#5A8A6B]/14 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#2F6141]">
                  {derived.passedCount}/{derived.totalProjects} passed
                </span>
              </div>

              <div className="mt-3.5 space-y-2.5">
                {derived.projects.map((dp) => {
                  const isPassed = dp.derivedStatus === "passed";
                  return (
                    <div
                      key={dp.project.id}
                      className="flex items-center justify-between gap-3 rounded-[12px] border border-[#E4DED7] bg-[#F8F5F1] px-4 py-3"
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        {isPassed ? (
                          <CheckCircle2
                            className="h-4.5 w-4.5 shrink-0 text-[#5A8A6B]"
                            aria-hidden="true"
                          />
                        ) : (
                          <Lock
                            className="h-4 w-4 shrink-0 text-[#6B655F]"
                            aria-hidden="true"
                          />
                        )}
                        <div className="min-w-0">
                          <p className="truncate text-[13.5px] font-semibold text-[#222222]">
                            {dp.project.title}
                          </p>
                          <p className="font-mono text-[11px] text-[#6B655F]">
                            {dp.project.code} · {dp.project.tierName}
                          </p>
                        </div>
                      </div>
                      <span
                        className={
                          isPassed
                            ? "shrink-0 text-[12px] font-medium text-[#2F6141]"
                            : "shrink-0 text-[12px] text-[#6B655F]"
                        }
                      >
                        {isPassed ? "Passed" : "Pending"}
                      </span>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* What's included */}
            <section className="grid gap-3 sm:grid-cols-3">
              <div className="rounded-[14px] border border-[#E4DED7] bg-white p-4">
                <ShieldCheck
                  className="h-4.5 w-4.5 text-[#5468C4]"
                  aria-hidden="true"
                />
                <p className="mt-2 text-[13px] font-semibold text-[#222222]">
                  Unique ID
                </p>
                <p className="mt-0.5 text-[12px] text-[#6B655F]">
                  Publicly verifiable record online.
                </p>
              </div>
              <div className="rounded-[14px] border border-[#E4DED7] bg-white p-4">
                <QrCode
                  className="h-4.5 w-4.5 text-[#5468C4]"
                  aria-hidden="true"
                />
                <p className="mt-2 text-[13px] font-semibold text-[#222222]">
                  Scannable QR
                </p>
                <p className="mt-0.5 text-[12px] text-[#6B655F]">
                  Links straight to /verify.
                </p>
              </div>
              <div className="rounded-[14px] border border-[#E4DED7] bg-white p-4">
                <Award
                  className="h-4.5 w-4.5 text-[#5468C4]"
                  aria-hidden="true"
                />
                <p className="mt-2 text-[13px] font-semibold text-[#222222]">
                  A4 PDF Ready
                </p>
                <p className="mt-0.5 text-[12px] text-[#6B655F]">
                  Print or save cleanly anytime.
                </p>
              </div>
            </section>
          </div>

          {/* RIGHT: Itemized Summary & Action */}
          <aside className="lg:col-span-5">
            <div className="rounded-[16px] border border-[#222222]/15 bg-white p-5 sm:p-6 lg:sticky lg:top-6">
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#5468C4]">
                Order Summary
              </p>
              <h2 className="mt-1 text-[21px] font-semibold tracking-[-0.02em] text-[#222222]">
                Certificate issuance
              </h2>

              <dl className="mt-4 space-y-2.5 border-y border-[#E4DED7] py-4 text-[13.5px]">
                <div className="flex items-center justify-between gap-2">
                  <dt className="text-[#6B655F]">Internship registration</dt>
                  <dd className="font-mono font-medium text-[#2F6141]">Free</dd>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <dt className="text-[#6B655F]">Project evaluations</dt>
                  <dd className="font-mono font-medium text-[#2F6141]">Free</dd>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <dt className="text-[#6B655F]">
                    {enrollment.planDays}-day certificate ({enrollment.planTierName})
                  </dt>
                  <dd className="font-mono font-medium text-[#222222]">
                    {priceLabel}
                  </dd>
                </div>
              </dl>

              <div className="mt-4 flex items-baseline justify-between gap-2">
                <span className="text-[14px] font-semibold text-[#222222]">
                  Total payable
                </span>
                <span className="font-mono text-[26px] font-semibold tracking-[-0.03em] text-[#222222]">
                  {priceLabel}
                </span>
              </div>

              <div className="mt-3 rounded-[10px] border border-[#E4DED7] bg-[#F8F5F1] px-3.5 py-2.5 text-[12.5px] text-[#6B655F]">
                <div className="flex items-center gap-2 font-medium text-[#222222]">
                  <Clock className="h-3.5 w-3.5 text-[#5468C4]" aria-hidden="true" />
                  <span>
                    Releases on {formatDisplayDate(enrollment.endDate)}
                  </span>
                </div>
                <p className="mt-0.5 pl-5.5 text-[12px]">
                  Certificates unlock once payment is confirmed and your end
                  date arrives.
                </p>
              </div>

              {/* Payment state controls */}
              <div className="mt-5">
                {!derived.canOpenPayment && (
                  <div className="flex items-center gap-2 rounded-[12px] border border-dashed border-[#C9C1B8] bg-[#FFF9F6] px-4 py-3 text-[13px] text-[#6B655F]">
                    <Lock className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>
                      Pass all {derived.totalProjects} projects to unlock
                      payment.
                    </span>
                  </div>
                )}

                {derived.canOpenPayment &&
                  (derived.paymentStatus === "due" ||
                    derived.paymentStatus === "failed") && (
                    <div className="space-y-3">
                      {derived.paymentStatus === "failed" && (
                        <div
                          role="alert"
                          className="flex items-start gap-2 rounded-[10px] border border-[#B23A2E]/35 bg-[#B23A2E]/8 p-3 text-[12.5px] text-[#B23A2E]"
                        >
                          <XCircle
                            className="mt-0.5 h-4 w-4 shrink-0"
                            aria-hidden="true"
                          />
                          <span>
                            {enrollment.paymentErrorReason ??
                              "Previous payment attempt failed. No fee was deducted."}
                          </span>
                        </div>
                      )}
                      <button
                        type="button"
                        disabled={processing}
                        onClick={handleMockPay}
                        className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#FF7448] px-6 py-3 text-[14px] font-semibold text-[#222222] transition-colors hover:bg-[#E85C30] disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#222222]"
                      >
                        <CreditCard className="h-4 w-4" aria-hidden="true" />
                        <span>
                          {processing
                            ? "Confirming (mock)…"
                            : derived.paymentStatus === "failed"
                            ? `Retry ${priceLabel}`
                            : `Pay ${priceLabel} (mock)`}
                        </span>
                      </button>
                    </div>
                  )}

                {derived.canOpenPayment &&
                  derived.paymentStatus === "processing" && (
                    <div className="flex items-start gap-2.5 rounded-[12px] border border-[#5468C4]/35 bg-[#E8EFFF] p-3.5 text-[13px] text-[#39428F]">
                      <Hourglass
                        className="mt-0.5 h-4 w-4 shrink-0"
                        aria-hidden="true"
                      />
                      <span>
                        Payment processing — do not retry while confirmation is
                        in progress.
                      </span>
                    </div>
                  )}

                {derived.canOpenPayment &&
                  derived.paymentStatus === "paid" && (
                    <div className="flex items-start gap-2.5 rounded-[12px] border border-[#5A8A6B]/35 bg-[#5A8A6B]/12 p-3.5 text-[13px] text-[#2F6141]">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0"
                        aria-hidden="true"
                      />
                      <span>
                        Paid ({enrollment.paymentReference ?? "mock receipt"}).
                        Your certificate unlocks on{" "}
                        {formatDisplayDate(enrollment.endDate)}.
                      </span>
                    </div>
                  )}
              </div>

              <p className="mt-3 text-center text-[11.5px] text-[#6B655F]">
                No deadline to pay · Frontend preview only (no real charge).
              </p>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}
