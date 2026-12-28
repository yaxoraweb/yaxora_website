"use client";

import React from "react";
import { AlertTriangle, RotateCw } from "lucide-react";

export function DashboardLoadingSkeleton() {
  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading dashboard"
      className="space-y-6"
    >
      <div className="h-4 w-32 animate-pulse rounded bg-[#E4DED7]/70" />
      <div className="h-10 w-2/3 animate-pulse rounded bg-[#E4DED7]/70" />
      <div className="rounded-[16px] border border-[#E4DED7] bg-white p-8">
        <div className="h-4 w-28 animate-pulse rounded bg-[#E4DED7]/60" />
        <div className="mt-4 h-7 w-1/2 animate-pulse rounded bg-[#E4DED7]/60" />
        <div className="mt-3 h-4 w-3/4 animate-pulse rounded bg-[#E4DED7]/50" />
        <div className="mt-6 h-10 w-44 animate-pulse rounded-full bg-[#E4DED7]/60" />
      </div>
      <div className="h-28 rounded-[14px] border border-dashed border-[#C9C1B8] bg-[#FFF9F6]" />
      <span className="sr-only">Loading your dashboard details…</span>
    </div>
  );
}

export function DashboardErrorPanel({
  message,
  onRetry,
}: {
  message: string;
  onRetry: () => void;
}) {
  return (
    <div
      role="alert"
      className="rounded-[16px] border border-[#B23A2E]/40 bg-white p-6 sm:p-8"
    >
      <div className="flex items-start gap-3">
        <AlertTriangle
          className="mt-0.5 h-5 w-5 shrink-0 text-[#B23A2E]"
          aria-hidden="true"
        />
        <div className="space-y-2">
          <h2 className="text-[20px] font-semibold tracking-[-0.02em] text-[#222222]">
            Could not load this view
          </h2>
          <p className="max-w-[56ch] text-[14.5px] text-[#6B655F]">{message}</p>
          <button
            type="button"
            onClick={onRetry}
            className="mt-2 inline-flex items-center gap-2 rounded-full bg-[#FF7448] px-5 py-2.5 text-[14px] font-semibold text-[#222222] transition-colors hover:bg-[#E85C30] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#222222]"
          >
            <RotateCw className="h-4 w-4" aria-hidden="true" />
            <span>Retry</span>
          </button>
        </div>
      </div>
    </div>
  );
}
