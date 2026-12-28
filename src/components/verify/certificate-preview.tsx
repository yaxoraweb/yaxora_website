"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Maximize2, X } from "lucide-react";
import { YaxoraLogo } from "@/components/yaxora-logo";
import {
  getVerificationUrl,
  type CertificateRecord,
} from "@/lib/certificates";
import { CertificateSeal } from "@/components/verify/certificate-seal";
import { CertificateQr } from "@/components/verify/certificate-qr";

function CertificateSheet({
  certificate,
  large = false,
}: {
  certificate: CertificateRecord;
  large?: boolean;
}) {
  const verifyUrl = getVerificationUrl(certificate.id);

  return (
    <div
      className={`relative aspect-[297/210] w-full overflow-hidden rounded-[10px] border border-[#D8D1C9] bg-[#FFFDFB] text-[#222222] shadow-[0_18px_46px_-22px_rgba(34,34,34,0.18)] ${
        large ? "p-6 sm:p-10 md:p-12" : "p-4 sm:p-6"
      }`}
    >
      {/* Fine double hairline registry frame */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute border border-[#E4DED7] ${
          large ? "inset-3 sm:inset-4" : "inset-2"
        }`}
      />
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute border border-[#5468C4]/25 ${
          large ? "inset-4 sm:inset-5" : "inset-3"
        }`}
      />

      {/* Living seal watermark in top-right */}
      <CertificateSeal
        id={certificate.id}
        className={`pointer-events-none absolute opacity-75 ${
          large
            ? "top-4 right-4 h-28 w-28 sm:top-6 sm:right-6 sm:h-40 sm:w-40"
            : "top-2 right-2 h-16 w-16 sm:h-20 sm:w-20"
        }`}
      />

      <div className="relative z-10 flex h-full flex-col justify-between">
        {/* Header */}
        <div className="flex items-start justify-between gap-4">
          <div>
            <YaxoraLogo className={large ? "h-6 sm:h-8" : "h-4 sm:h-5"} />
            <p
              className={`mt-1 uppercase tracking-[0.18em] text-[#5468C4] ${
                large ? "text-[9px] sm:text-[11px]" : "text-[6.5px] sm:text-[7.5px]"
              }`}
            >
              Certificate of Completion
            </p>
          </div>

          {certificate.isSampleData && (
            <span
              className={`rounded-full border border-[#D9A441]/50 bg-[#D9A441]/12 font-medium uppercase tracking-[0.1em] text-[#8A6214] ${
                large
                  ? "mr-24 px-2.5 py-0.5 text-[9px] sm:mr-36 sm:text-[10px]"
                  : "mr-12 px-1.5 py-0.5 text-[6px] sm:mr-16"
              }`}
            >
              Sample
            </span>
          )}
        </div>

        {/* Center Recipient Block */}
        <div className={large ? "my-auto py-4" : "my-auto py-2"}>
          <p
            className={`text-[#6B655F] ${
              large ? "text-[11px] sm:text-[13px]" : "text-[7px] sm:text-[8px]"
            }`}
          >
            This certifies that
          </p>
          <p
            className={`mt-0.5 font-sans font-medium tracking-[-0.03em] text-[#222222] ${
              large
                ? "text-[22px] sm:text-[34px] md:text-[40px]"
                : "text-[14px] sm:text-[18px]"
            }`}
          >
            {certificate.recipientName}
          </p>
          <p
            className={`mt-1 text-[#6B655F] ${
              large ? "max-w-[52ch] text-[11px] leading-relaxed sm:text-[13.5px]" : "text-[7px] leading-snug sm:text-[8.5px]"
            }`}
          >
            completed the{" "}
            <span className="font-medium text-[#222222]">
              {certificate.duration}
            </span>{" "}
            virtual internship in{" "}
            <span className="font-medium text-[#222222]">
              {certificate.domain}
            </span>{" "}
            ({certificate.tier} tier), from {certificate.startDate} to{" "}
            {certificate.endDate}.
          </p>
        </div>

        {/* Footer Rule: Issue Date + ID + Scannable QR */}
        <div className="flex items-end justify-between gap-4 border-t border-[#E4DED7] pt-2">
          <div className={large ? "space-y-1" : "space-y-0.5"}>
            <p
              className={`text-[#6B655F] ${
                large ? "text-[10px] sm:text-[11.5px]" : "text-[6.5px] sm:text-[7.5px]"
              }`}
            >
              Issued {certificate.issueDate}
            </p>
            <p
              className={`font-mono font-medium tracking-[0.04em] text-[#222222] ${
                large ? "text-[11px] sm:text-[13px]" : "text-[7px] sm:text-[8.5px]"
              }`}
            >
              {certificate.id}
            </p>
          </div>

          <div className="shrink-0 rounded-[4px] border border-[#E4DED7] bg-white p-0.5">
            <CertificateQr
              value={verifyUrl}
              className={large ? "h-12 w-12 sm:h-16 sm:w-16" : "h-8 w-8 sm:h-10 sm:w-10"}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export function CertificatePreview({
  certificate,
}: {
  certificate: CertificateRecord;
}) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [enlarged, setEnlarged] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const wasOpenRef = useRef(false);

  useEffect(() => {
    if (!enlarged) {
      if (wasOpenRef.current) {
        wasOpenRef.current = false;
        triggerRef.current?.focus();
      }
      return;
    }

    wasOpenRef.current = true;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const t = window.setTimeout(() => closeRef.current?.focus(), 20);

    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        e.preventDefault();
        setEnlarged(false);
      }
    }

    document.addEventListener("keydown", onKeyDown);
    return () => {
      window.clearTimeout(t);
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [enlarged]);

  return (
    <>
      <div>
        <button
          ref={triggerRef}
          type="button"
          onClick={() => setEnlarged(true)}
          aria-label="Enlarge certificate preview"
          className="group relative block w-full rounded-[12px] text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#5468C4]"
        >
          <CertificateSheet certificate={certificate} />

          <span className="mt-2.5 inline-flex items-center gap-1.5 text-[13px] font-medium text-[#6B655F] transition-colors group-hover:text-[#5468C4]">
            <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Click to enlarge preview</span>
          </span>
        </button>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {enlarged && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8">
            <motion.div
              aria-hidden="true"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: prefersReducedMotion ? 0.1 : 0.22 }}
              onClick={() => setEnlarged(false)}
              className="fixed inset-0 bg-[#222222]/55 backdrop-blur-[2px]"
            />

            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Enlarged certificate preview"
              initial={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, scale: 0.96, y: 10 }
              }
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, scale: 0.96, y: 8 }
              }
              transition={{
                duration: prefersReducedMotion ? 0.1 : 0.28,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="relative z-10 w-full max-w-[920px]"
            >
              <button
                ref={closeRef}
                type="button"
                onClick={() => setEnlarged(false)}
                aria-label="Close enlarged certificate preview"
                className="absolute -top-12 right-0 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#222222] shadow-md transition-colors hover:bg-[#FF7448] hover:text-[#222222] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>

              <CertificateSheet certificate={certificate} large />
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
