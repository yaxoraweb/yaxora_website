"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { AlertCircle, ArrowRight } from "lucide-react";
import {
  buildCertificateId,
  CERTIFICATE_SEGMENT_ALPHABET_REGEX,
  isValidCertificateId,
  parseCertificateSegments,
  SAMPLE_CERTIFICATE_IDS,
} from "@/lib/certificates";
import { CertificateSeal } from "@/components/verify/certificate-seal";

export function VerifyEntryClient() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [year, setYear] = useState("");
  const [part1, setPart1] = useState("");
  const [part2, setPart2] = useState("");
  const [error, setError] = useState<string | null>(null);

  const yearRef = useRef<HTMLInputElement>(null);
  const part1Ref = useRef<HTMLInputElement>(null);
  const part2Ref = useRef<HTMLInputElement>(null);

  // Prefill when coming back from "Edit & retry" (?id=...)
  useEffect(() => {
    const raw = searchParams.get("id");
    if (!raw) return;
    const segs = parseCertificateSegments(raw);
    setYear(segs.year);
    setPart1(segs.part1);
    setPart2(segs.part2);
  }, [searchParams]);

  const currentId = useMemo(
    () => buildCertificateId({ year, part1, part2 }),
    [year, part1, part2]
  );

  // Live decorative seal responds subtly as the user types
  const sealSeed = useMemo(() => {
    const combined = `${year}${part1}${part2}`;
    return combined ? `YX-${combined}` : "YX-26-REGISTRY";
  }, [year, part1, part2]);

  function applyPastedValue(raw: string) {
    const segs = parseCertificateSegments(raw);
    setYear(segs.year);
    setPart1(segs.part1);
    setPart2(segs.part2);
    setError(null);

    if (segs.part2.length === 4) {
      part2Ref.current?.focus();
    } else if (segs.part1.length === 4) {
      part2Ref.current?.focus();
    } else if (segs.year.length === 2) {
      part1Ref.current?.focus();
    } else {
      yearRef.current?.focus();
    }
  }

  function handlePaste(e: React.ClipboardEvent<HTMLInputElement>) {
    const text = e.clipboardData.getData("text");
    if (!text) return;
    e.preventDefault();
    applyPastedValue(text);
  }

  function handleYearChange(e: React.ChangeEvent<HTMLInputElement>) {
    const raw = e.target.value;
    if (raw.length > 2) {
      applyPastedValue(raw);
      return;
    }
    const clean = raw.replace(/\D/g, "").slice(0, 2);
    setYear(clean);
    setError(null);
    if (clean.length === 2) {
      part1Ref.current?.focus();
    }
  }

  function handlePart1Change(e: React.ChangeEvent<HTMLInputElement>) {
    const raw = e.target.value;
    if (raw.length > 4) {
      applyPastedValue(`YX-${year}-${raw}`);
      return;
    }
    const clean = raw
      .toUpperCase()
      .replace(CERTIFICATE_SEGMENT_ALPHABET_REGEX, "")
      .slice(0, 4);
    setPart1(clean);
    setError(null);
    if (clean.length === 4) {
      part2Ref.current?.focus();
    }
  }

  function handlePart2Change(e: React.ChangeEvent<HTMLInputElement>) {
    const raw = e.target.value;
    if (raw.length > 4) {
      applyPastedValue(`YX-${year}-${part1}-${raw}`);
      return;
    }
    const clean = raw
      .toUpperCase()
      .replace(CERTIFICATE_SEGMENT_ALPHABET_REGEX, "")
      .slice(0, 4);
    setPart2(clean);
    setError(null);
  }

  function handlePart1KeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Backspace" && part1.length === 0) {
      yearRef.current?.focus();
    } else if (e.key === "ArrowLeft" && e.currentTarget.selectionStart === 0) {
      yearRef.current?.focus();
    } else if (
      e.key === "ArrowRight" &&
      e.currentTarget.selectionStart === part1.length
    ) {
      part2Ref.current?.focus();
    }
  }

  function handlePart2KeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Backspace" && part2.length === 0) {
      part1Ref.current?.focus();
    } else if (e.key === "ArrowLeft" && e.currentTarget.selectionStart === 0) {
      part1Ref.current?.focus();
    }
  }

  function handleYearKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (
      e.key === "ArrowRight" &&
      e.currentTarget.selectionStart === year.length
    ) {
      part1Ref.current?.focus();
    }
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!isValidCertificateId(currentId)) {
      setError("Check the ID and try again");
      if (year.length < 2) yearRef.current?.focus();
      else if (part1.length < 4) part1Ref.current?.focus();
      else part2Ref.current?.focus();
      return;
    }
    setError(null);
    router.push(`/verify/${encodeURIComponent(currentId)}`);
  }

  return (
    <section className="relative flex flex-1 items-center overflow-x-clip py-12 sm:py-16 lg:py-20">
      {/* Mobile small decorative seal behind header */}
      <CertificateSeal
        id={sealSeed}
        className="pointer-events-none absolute -top-6 -right-12 h-52 w-52 opacity-40 lg:hidden"
      />

      {/* Desktop large living seal bleeding off the right edge */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 -right-36 hidden -translate-y-1/2 lg:block xl:-right-28"
      >
        <CertificateSeal
          id={sealSeed}
          className="h-[540px] w-[540px] xl:h-[640px] xl:w-[640px]"
        />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1320px] px-4 sm:px-6">
        <div className="max-w-[660px]">
          <p className="text-sm font-bold uppercase tracking-[0.14em] text-[#5468C4] sm:text-base">
            Certificate Registry
          </p>

          <h1 className="mt-4 font-sans text-[clamp(36px,5.2vw,64px)] font-medium leading-[1.04] tracking-[-0.038em] text-[#222222]">
            Check a certificate is{" "}
            <span className="font-accent italic font-normal text-[#FF7448]">
              genuine
            </span>
          </h1>

          {/* Segmented Accessible Certificate ID Input */}
          <form onSubmit={handleSubmit} noValidate className="mt-10">
            <fieldset aria-describedby={error ? "verify-id-error" : "verify-id-hint"}>
              <legend className="mb-3 text-[14px] font-medium text-[#222222]">
                Certificate ID
              </legend>

              <div
                className={`flex flex-wrap items-center gap-2 rounded-[20px] border bg-[#FFFFFF] p-2.5 shadow-[0_14px_34px_-24px_rgba(34,34,34,0.18)] transition-colors sm:inline-flex sm:flex-nowrap sm:gap-2.5 sm:p-3 ${
                  error
                    ? "border-[#B23A2E] ring-2 ring-[#B23A2E]/15"
                    : "border-[#E4DED7] focus-within:border-[#5468C4] focus-within:ring-2 focus-within:ring-[#5468C4]/20"
                }`}
              >
                {/* Fixed YX prefix */}
                <span
                  aria-hidden="true"
                  className="inline-flex h-[52px] items-center rounded-[13px] bg-[#F6F1EC] px-4 font-mono text-[20px] font-semibold tracking-[0.06em] text-[#222222] sm:h-[58px] sm:text-[24px]"
                >
                  YX
                </span>

                <span
                  aria-hidden="true"
                  className="font-mono text-[22px] text-[#CFC7BE]"
                >
                  -
                </span>

                {/* 2 digits */}
                <input
                  ref={yearRef}
                  type="text"
                  inputMode="numeric"
                  autoComplete="off"
                  spellCheck={false}
                  maxLength={16}
                  value={year}
                  onChange={handleYearChange}
                  onPaste={handlePaste}
                  onKeyDown={handleYearKeyDown}
                  aria-label="Certificate ID year, 2 digits"
                  aria-invalid={Boolean(error)}
                  placeholder="26"
                  className="h-[52px] w-[62px] rounded-[12px] bg-[#FFF9F6] text-center font-mono text-[20px] font-medium tracking-[0.08em] text-[#222222] placeholder:text-[#CFC7BE] focus:bg-[#FFFFFF] focus:outline-2 focus:outline-offset-0 focus:outline-[#5468C4] sm:h-[58px] sm:w-[72px] sm:text-[24px]"
                />

                <span
                  aria-hidden="true"
                  className="font-mono text-[22px] text-[#CFC7BE]"
                >
                  -
                </span>

                {/* 4 chars */}
                <input
                  ref={part1Ref}
                  type="text"
                  autoComplete="off"
                  autoCapitalize="characters"
                  spellCheck={false}
                  maxLength={16}
                  value={part1}
                  onChange={handlePart1Change}
                  onPaste={handlePaste}
                  onKeyDown={handlePart1KeyDown}
                  aria-label="Certificate ID first block, 4 characters"
                  aria-invalid={Boolean(error)}
                  placeholder="7K4M"
                  className="h-[52px] w-[108px] rounded-[12px] bg-[#FFF9F6] text-center font-mono text-[20px] font-medium uppercase tracking-[0.08em] text-[#222222] placeholder:text-[#CFC7BE] focus:bg-[#FFFFFF] focus:outline-2 focus:outline-offset-0 focus:outline-[#5468C4] sm:h-[58px] sm:w-[126px] sm:text-[24px]"
                />

                <span
                  aria-hidden="true"
                  className="font-mono text-[22px] text-[#CFC7BE]"
                >
                  -
                </span>

                {/* 4 chars */}
                <input
                  ref={part2Ref}
                  type="text"
                  autoComplete="off"
                  autoCapitalize="characters"
                  spellCheck={false}
                  maxLength={16}
                  value={part2}
                  onChange={handlePart2Change}
                  onPaste={handlePaste}
                  onKeyDown={handlePart2KeyDown}
                  aria-label="Certificate ID second block, 4 characters"
                  aria-invalid={Boolean(error)}
                  placeholder="9QXD"
                  className="h-[52px] w-[108px] rounded-[12px] bg-[#FFF9F6] text-center font-mono text-[20px] font-medium uppercase tracking-[0.08em] text-[#222222] placeholder:text-[#CFC7BE] focus:bg-[#FFFFFF] focus:outline-2 focus:outline-offset-0 focus:outline-[#5468C4] sm:h-[58px] sm:w-[126px] sm:text-[24px]"
                />
              </div>
            </fieldset>

            {/* Inline error or calm hint */}
            <div className="mt-3 min-h-[24px]" aria-live="polite">
              {error ? (
                <p
                  id="verify-id-error"
                  role="alert"
                  className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[#B23A2E]"
                >
                  <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{error}</span>
                </p>
              ) : (
                <p id="verify-id-hint" className="text-[13.5px] text-[#6B655F]">
                  Paste a full ID with or without dashes — it formats automatically.
                </p>
              )}
            </div>

            <div className="mt-6">
              <button
                type="submit"
                className="inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-full bg-[#FF7448] px-8 py-3 text-[15.5px] font-semibold text-[#222222] shadow-[0_12px_28px_-10px_rgba(255,116,72,0.5)] transition-colors hover:bg-[#E85C30] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5468C4]"
              >
                <span>Verify certificate</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </form>

          {/* Two ways to verify */}
          <p className="mt-8 border-t border-[#E4DED7] pt-5 text-[15px] leading-[1.6] text-[#6B655F]">
            Scan the QR code on the certificate or type its ID above.
          </p>

          {/* Clearly labelled sample IDs for frontend testing */}
          <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-[12.5px] text-[#6B655F]">
            <span>Sample IDs:</span>
            {SAMPLE_CERTIFICATE_IDS.map((sample) => (
              <Link
                key={sample.id}
                href={`/verify/${sample.id}`}
                className="font-mono text-[#5468C4] underline decoration-[#D3E1FF] underline-offset-4 transition-colors hover:text-[#39428F] hover:decoration-[#5468C4]"
                title={sample.label}
              >
                {sample.id}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
