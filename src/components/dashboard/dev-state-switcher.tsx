"use client";

import React, { useState } from "react";
import { SlidersHorizontal, X } from "lucide-react";
import type { PlanDays } from "@/content/programProjects";
import { PREVIEW_MODE_OPTIONS } from "@/lib/dashboard/mock-data";
import type { DashboardPreviewMode } from "@/lib/dashboard/types";
import { useDashboard } from "@/components/dashboard/dashboard-provider";

const PLAN_OPTIONS: PlanDays[] = [15, 30, 45, 60, 90, 180];

/**
 * Development-only preview switcher allowing reviewers to inspect every
 * enrollment state and duration plan across all dashboard routes.
 */
export function DevStateSwitcher() {
  const [open, setOpen] = useState(false);
  const { previewMode, planDays, setPreviewMode, setPlanDays } = useDashboard();

  return (
    <div className="fixed right-3 bottom-[72px] z-50 lg:right-5 lg:bottom-5">
      {open ? (
        <div
          role="dialog"
          aria-label="Developer state and plan switcher"
          className="w-[300px] max-w-[calc(100vw-24px)] rounded-[14px] border border-[#E4DED7] bg-white p-4 shadow-[0_14px_38px_-14px_rgba(34,34,34,0.22)]"
        >
          <div className="flex items-center justify-between gap-2 border-b border-[#E4DED7] pb-2.5">
            <div>
              <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#5468C4]">
                Dev Preview Switcher
              </p>
              <p className="text-[11px] text-[#6B655F]">
                Hidden in production builds
              </p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close dev switcher"
              className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-[#E4DED7] text-[#6B655F] hover:text-[#222222] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5468C4]"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-3 space-y-3">
            <div>
              <label
                htmlFor="dev-state-select"
                className="block text-[11px] font-semibold uppercase tracking-[0.1em] text-[#6B655F]"
              >
                State
              </label>
              <select
                id="dev-state-select"
                value={previewMode}
                onChange={(e) =>
                  setPreviewMode(e.target.value as DashboardPreviewMode)
                }
                className="mt-1 w-full rounded-[8px] border border-[#E4DED7] bg-[#FFF9F6] px-2.5 py-2 text-[13px] text-[#222222] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5468C4]"
              >
                {PREVIEW_MODE_OPTIONS.map((opt) => (
                  <option key={opt.key} value={opt.key}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#6B655F]">
                Plan duration
              </p>
              <div className="mt-1.5 grid grid-cols-3 gap-1.5">
                {PLAN_OPTIONS.map((days) => (
                  <button
                    key={days}
                    type="button"
                    onClick={() => setPlanDays(days)}
                    className={`rounded-[8px] border px-2 py-1.5 font-mono text-[12px] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5468C4] ${
                      planDays === days
                        ? "border-[#5468C4] bg-[#D3E1FF] font-semibold text-[#222222]"
                        : "border-[#E4DED7] bg-white text-[#6B655F] hover:border-[#222222]/40 hover:text-[#222222]"
                    }`}
                  >
                    {days}d
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="inline-flex items-center gap-2 rounded-full border border-[#5468C4]/40 bg-white px-3.5 py-2 font-mono text-[11px] font-medium text-[#222222] shadow-[0_8px_20px_-8px_rgba(34,34,34,0.2)] transition-colors hover:border-[#5468C4] hover:bg-[#D3E1FF]/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5468C4]"
        >
          <SlidersHorizontal
            className="h-3.5 w-3.5 text-[#5468C4]"
            aria-hidden="true"
          />
          <span>
            DEV · {previewMode} · {planDays}d
          </span>
        </button>
      )}
    </div>
  );
}
