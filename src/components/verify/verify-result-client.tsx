"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  AlertCircle,
  AlertTriangle,
  ArrowLeft,
  Check,
  CheckCircle2,
  Copy,
  RefreshCw,
  SearchX,
  ShieldAlert,
} from "lucide-react";
import {
  getCertificate,
  getVerificationUrl,
  isValidCertificateId,
  type CertificateLookupResult,
} from "@/lib/certificates";
import { CertificateSeal } from "@/components/verify/certificate-seal";
import { CertificatePreview } from "@/components/verify/certificate-preview";

type ViewState =
  | { kind: "invalid"; id: string }
  | { kind: "loading"; id: string }
  | { kind: "result"; data: CertificateLookupResult };

export function VerifyResultClient({ rawId }: { rawId: string }) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const normalizedId = decodeURIComponent(rawId).trim().toUpperCase();

  const [view, setView] = useState<ViewState>(() =>
    isValidCertificateId(normalizedId)
      ? { kind: "loading", id: normalizedId }
      : { kind: "invalid", id: normalizedId }
  );
  const [copied, setCopied] = useState(false);

  const runLookup = useCallback(async (idToCheck: string) => {
    if (!isValidCertificateId(idToCheck)) {
      setView({ kind: "invalid", id: idToCheck });
      return;
    }

    setView({ kind: "loading", id: idToCheck });
    try {
      const result = await getCertificate(idToCheck);
      setView({ kind: "result", data: result });
    } catch {
      setView({ kind: "result", data: { status: "error", id: idToCheck } });
    }
  }, []);

  useEffect(() => {
    runLookup(normalizedId);
  }, [normalizedId, runLookup]);

  async function handleCopyLink(id: string) {
    const url = getVerificationUrl(id);
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  }

  return (
    <section className="relative flex flex-1 items-center py-12 sm:py-16 lg:py-20">
      <div className="mx-auto w-full max-w-[1320px] px-4 sm:px-6">
        <div aria-live="polite" aria-atomic="true">
          {/* 1. LOADING */}
          {view.kind === "loading" && (
            <div className="mx-auto flex max-w-[560px] flex-col items-center py-12 text-center">
              <CertificateSeal
                id={view.id}
                variant="loading"
                className="h-44 w-44 sm:h-52 sm:w-52"
              />
              <h1 className="mt-6 font-sans text-[28px] font-medium tracking-[-0.03em] text-[#222222]">
                Checking the record
              </h1>
              <p className="mt-2 font-mono text-[14px] text-[#6B655F]">
                {view.id}
              </p>
            </div>
          )}

          {/* 2. INVALID FORMAT */}
          {view.kind === "invalid" && (
            <div className="mx-auto max-w-[600px] border-t border-b border-[#E4DED7] py-12">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#B23A2E]/30 bg-[#B23A2E]/8 px-3.5 py-1.5 text-[13px] font-semibold text-[#B23A2E]">
                <AlertCircle className="h-4 w-4" aria-hidden="true" />
                <span>Invalid certificate ID</span>
              </div>

              <h1 className="mt-5 font-sans text-[clamp(28px,3.6vw,40px)] font-medium leading-[1.1] tracking-[-0.03em] text-[#222222]">
                Check the ID and try again
              </h1>

              {view.id && (
                <p className="mt-3 font-mono text-[15px] text-[#6B655F]">
                  {view.id}
                </p>
              )}

              <p className="mt-4 text-[15.5px] leading-[1.6] text-[#6B655F]">
                Certificate IDs follow the format{" "}
                <span className="font-mono text-[#222222]">
                  YX-00-XXXX-XXXX
                </span>
                .
              </p>

              <div className="mt-8">
                <Link
                  href={`/verify${view.id ? `?id=${encodeURIComponent(view.id)}` : ""}`}
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#FF7448] px-7 py-3 text-[15px] font-semibold text-[#222222] transition-colors hover:bg-[#E85C30] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5468C4]"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  <span>Edit ID and try again</span>
                </Link>
              </div>
            </div>
          )}

          {/* 3. VERIFIED */}
          {view.kind === "result" && view.data.status === "verified" && (
            <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-14">
              {/* Left: Registry Entry */}
              <div className="lg:col-span-6">
                <div className="flex flex-wrap items-center gap-5">
                  <CertificateSeal
                    id={view.data.certificate.id}
                    variant="draw"
                    className="h-28 w-28 shrink-0 sm:h-32 sm:w-32"
                  />

                  <motion.div
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: prefersReducedMotion ? 0 : 0.4,
                      delay: prefersReducedMotion ? 0 : 0.85,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    <div className="inline-flex items-center gap-2 rounded-full border border-[#5A8A6B]/30 bg-[#5A8A6B]/10 px-3.5 py-1.5 text-[13px] font-semibold text-[#3B644A]">
                      <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                      <span>Verified by Yaxora</span>
                    </div>

                    <h1 className="mt-3 font-sans text-[clamp(28px,3.6vw,40px)] font-medium leading-[1.08] tracking-[-0.03em] text-[#222222]">
                      {view.data.certificate.recipientName}
                    </h1>

                    {view.data.certificate.isSampleData && (
                      <p className="mt-1.5 text-[13px] font-medium text-[#8A6214]">
                        Sample data for preview
                      </p>
                    )}
                  </motion.div>
                </div>

                {/* Fine-ruled Register Entry */}
                <dl className="mt-8 divide-y divide-[#E4DED7] border-t border-b border-[#E4DED7]">
                  {[
                    {
                      label: "Domain",
                      value: view.data.certificate.domain,
                      mono: false,
                    },
                    {
                      label: "Duration",
                      value: view.data.certificate.duration,
                      mono: false,
                    },
                    {
                      label: "Tier",
                      value: view.data.certificate.tier,
                      mono: false,
                    },
                    {
                      label: "Start date",
                      value: view.data.certificate.startDate,
                      mono: false,
                    },
                    {
                      label: "End date",
                      value: view.data.certificate.endDate,
                      mono: false,
                    },
                    {
                      label: "Issue date",
                      value: view.data.certificate.issueDate,
                      mono: false,
                    },
                    {
                      label: "Certificate ID",
                      value: view.data.certificate.id,
                      mono: true,
                    },
                  ].map((row) => (
                    <div
                      key={row.label}
                      className="flex flex-col justify-between gap-1 py-3.5 sm:flex-row sm:items-baseline sm:gap-4"
                    >
                      <dt className="text-[14px] text-[#6B655F]">
                        {row.label}
                      </dt>
                      <dd
                        className={`text-[15.5px] font-medium text-[#222222] ${
                          row.mono ? "font-mono tracking-[0.03em]" : ""
                        }`}
                      >
                        {row.value}
                      </dd>
                    </div>
                  ))}
                </dl>

                <p className="mt-5 text-[14px] text-[#6B655F]">
                  Check that these details match the copy you received.
                </p>

                {/* Actions */}
                <div className="mt-7 flex flex-wrap items-center gap-3.5">
                  <button
                    type="button"
                    onClick={() =>
                      view.kind === "result" &&
                      view.data.status === "verified" &&
                      handleCopyLink(view.data.certificate.id)
                    }
                    className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#FF7448] px-6 py-3 text-[15px] font-semibold text-[#222222] shadow-[0_10px_24px_-10px_rgba(255,116,72,0.5)] transition-colors hover:bg-[#E85C30] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5468C4]"
                  >
                    {copied ? (
                      <>
                        <Check className="h-4 w-4" aria-hidden="true" />
                        <span>Link copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4" aria-hidden="true" />
                        <span>Copy verification link</span>
                      </>
                    )}
                  </button>

                  <Link
                    href="/verify"
                    className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-[#E4DED7] bg-[#FFFFFF] px-6 py-3 text-[15px] font-medium text-[#222222] transition-colors hover:border-[#222222]/30 hover:bg-[#F6F1EC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5468C4]"
                  >
                    <span>Verify another certificate</span>
                  </Link>
                </div>
              </div>

              {/* Right: Clickable A4 Landscape Certificate Preview */}
              <div className="lg:col-span-6 lg:pt-4">
                <CertificatePreview certificate={view.data.certificate} />
              </div>
            </div>
          )}

          {/* 4. REVOKED (broken seal, warning color, NO valid preview) */}
          {view.kind === "result" && view.data.status === "revoked" && (
            <div className="mx-auto max-w-[680px]">
              <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center">
                <CertificateSeal
                  id={view.data.id}
                  variant="revoked"
                  className="h-32 w-32 shrink-0 sm:h-36 sm:w-36"
                />

                <div>
                  <div className="inline-flex items-center gap-2 rounded-full border border-[#D9A441]/50 bg-[#D9A441]/14 px-3.5 py-1.5 text-[13px] font-semibold text-[#7A540E]">
                    <ShieldAlert className="h-4 w-4" aria-hidden="true" />
                    <span>Certificate revoked</span>
                  </div>

                  <h1 className="mt-4 font-sans text-[clamp(28px,3.8vw,42px)] font-medium leading-[1.08] tracking-[-0.03em] text-[#222222]">
                    This certificate is no longer valid
                  </h1>

                  <p className="mt-1.5 text-[13px] font-medium text-[#8A6214]">
                    Sample data for preview
                  </p>
                </div>
              </div>

              <dl className="mt-8 divide-y divide-[#E4DED7] border-t border-b border-[#E4DED7]">
                <div className="flex flex-col justify-between gap-1 py-3.5 sm:flex-row sm:items-baseline">
                  <dt className="text-[14px] text-[#6B655F]">Certificate ID</dt>
                  <dd className="font-mono text-[15.5px] font-medium text-[#222222]">
                    {view.data.id}
                  </dd>
                </div>
                <div className="flex flex-col justify-between gap-1 py-3.5 sm:flex-row sm:items-baseline">
                  <dt className="text-[14px] text-[#6B655F]">Domain</dt>
                  <dd className="text-[15.5px] font-medium text-[#222222]">
                    {view.data.domain}
                  </dd>
                </div>
                <div className="flex flex-col justify-between gap-1 py-3.5 sm:flex-row sm:items-baseline">
                  <dt className="text-[14px] text-[#6B655F]">Revoked on</dt>
                  <dd className="text-[15.5px] font-medium text-[#7A540E]">
                    {view.data.revokedDate}
                  </dd>
                </div>
                <div className="flex flex-col justify-between gap-1 py-3.5 sm:flex-row sm:items-baseline">
                  <dt className="text-[14px] text-[#6B655F]">Note</dt>
                  <dd className="text-[15px] text-[#222222]">
                    {view.data.reason}
                  </dd>
                </div>
              </dl>

              <div className="mt-8">
                <Link
                  href="/verify"
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-[#E4DED7] bg-[#FFFFFF] px-7 py-3 text-[15px] font-medium text-[#222222] transition-colors hover:border-[#222222]/30 hover:bg-[#F6F1EC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5468C4]"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  <span>Verify another certificate</span>
                </Link>
              </div>
            </div>
          )}

          {/* 5. NOT FOUND (no seal) */}
          {view.kind === "result" && view.data.status === "not_found" && (
            <div className="mx-auto max-w-[600px] border-t border-b border-[#E4DED7] py-12">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#E4DED7] bg-[#F6F1EC] px-3.5 py-1.5 text-[13px] font-semibold text-[#222222]">
                <SearchX className="h-4 w-4 text-[#6B655F]" aria-hidden="true" />
                <span>Not found</span>
              </div>

              <h1 className="mt-5 font-sans text-[clamp(28px,3.6vw,40px)] font-medium leading-[1.1] tracking-[-0.03em] text-[#222222]">
                No certificate matches this ID
              </h1>

              <p className="mt-3 font-mono text-[15px] text-[#6B655F]">
                {view.data.id}
              </p>

              <p className="mt-4 text-[15.5px] leading-[1.6] text-[#6B655F]">
                Double-check each character on the certificate and try again.
              </p>

              <div className="mt-8 flex flex-wrap gap-3.5">
                <Link
                  href={`/verify?id=${encodeURIComponent(view.data.id)}`}
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#FF7448] px-7 py-3 text-[15px] font-semibold text-[#222222] transition-colors hover:bg-[#E85C30] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5468C4]"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  <span>Edit ID and retry</span>
                </Link>
              </div>
            </div>
          )}

          {/* 6. ERROR / COULDN'T CHECK (no seal) */}
          {view.kind === "result" && view.data.status === "error" && (
            <div className="mx-auto max-w-[600px] border-t border-b border-[#E4DED7] py-12">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#B23A2E]/30 bg-[#B23A2E]/8 px-3.5 py-1.5 text-[13px] font-semibold text-[#B23A2E]">
                <AlertTriangle className="h-4 w-4" aria-hidden="true" />
                <span>Lookup unavailable</span>
              </div>

              <h1 className="mt-5 font-sans text-[clamp(28px,3.6vw,40px)] font-medium leading-[1.1] tracking-[-0.03em] text-[#222222]">
                We couldn&apos;t reach the records. Try again.
              </h1>

              <p className="mt-3 font-mono text-[15px] text-[#6B655F]">
                {view.data.id}
              </p>

              <div className="mt-8 flex flex-wrap gap-3.5">
                <button
                  type="button"
                  onClick={() => runLookup(normalizedId)}
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#FF7448] px-7 py-3 text-[15px] font-semibold text-[#222222] transition-colors hover:bg-[#E85C30] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5468C4]"
                >
                  <RefreshCw className="h-4 w-4" aria-hidden="true" />
                  <span>Retry</span>
                </button>

                <Link
                  href="/verify"
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-[#E4DED7] bg-[#FFFFFF] px-6 py-3 text-[15px] font-medium text-[#222222] transition-colors hover:bg-[#F6F1EC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5468C4]"
                >
                  <span>Verify another certificate</span>
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
