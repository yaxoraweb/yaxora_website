"use client";

import React, { useState } from "react";
import { Check, Copy } from "lucide-react";

/**
 * Optional LinkedIn share helper with a copyable caption. Never blocks any step.
 */
export function LinkedInShare({
  domainName,
  durationDays,
  certificateId,
  eyebrow = "Optional · LinkedIn post",
}: {
  domainName: string;
  durationDays: number;
  certificateId?: string;
  eyebrow?: string;
}) {
  const [copied, setCopied] = useState(false);

  const caption = certificateId
    ? `I completed the ${durationDays}-day ${domainName} virtual internship at YAXORA, building and submitting real projects reviewed against clear requirements. Certificate ID: ${certificateId}. Verify at https://yaxora.in/verify/${certificateId}`
    : `Started building my ${durationDays}-day ${domainName} virtual internship at YAXORA. Every project is reviewed against clear requirements with public verification at the end.`;

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(caption);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="rounded-[16px] border border-[#E4DED7] bg-white p-5 sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="space-y-1">
          <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#5468C4]">
            {eyebrow}
          </p>
          <p className="text-[14px] text-[#6B655F]">
            Optional — copy and share your update whenever you like. Never blocks
            any step.
          </p>
        </div>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#E4DED7] bg-[#FFF9F6] px-4 py-2 text-[13px] font-medium text-[#222222] transition-colors hover:border-[#5468C4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5468C4]"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-[#5A8A6B]" aria-hidden="true" />
              <span>Copied</span>
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5 text-[#5468C4]" aria-hidden="true" />
              <span>Copy caption</span>
            </>
          )}
        </button>
      </div>
      <p className="mt-4 rounded-[12px] border border-[#E4DED7] bg-[#F8F5F1] px-4 py-3.5 text-[13.5px] leading-relaxed text-[#222222]">
        {caption}
      </p>
    </div>
  );
}
