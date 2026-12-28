"use client";

import React from "react";
import { CalendarClock, Clock } from "lucide-react";
import { formatDisplayDate } from "@/lib/dates";
import type { TimelineMetrics } from "@/lib/dashboard/types";
import { cn } from "@/lib/utils";

function shortFmt(iso: string): string {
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

function daysBetween(fromIso: string, toIso: string): number {
  const [y1, m1, d1] = fromIso.split("-").map(Number);
  const [y2, m2, d2] = toIso.split("-").map(Number);
  return Math.round(
    (Date.UTC(y2, m2 - 1, d2) - Date.UTC(y1, m1 - 1, d1)) / 86_400_000
  );
}

/**
 * Clean, visual internship timeline bar with clear progress track,
 * shaded 3-day grace segment, milestone ticks, and 4 aligned date tiles.
 */
export function TimelineDimension({
  timeline,
}: {
  timeline: TimelineMetrics;
}) {
  const daysUntilStart = Math.max(
    0,
    daysBetween(timeline.todayIst, timeline.startDate)
  );
  const progressWidth = timeline.isBeforeStart
    ? 0
    : Math.min(100, Math.max(2, timeline.todayMarkerPercent));

  const statusText = timeline.isBeforeStart
    ? daysUntilStart === 1
      ? "Starts tomorrow"
      : `Starts in ${daysUntilStart} days`
    : timeline.isAfterGrace
    ? "Submission window closed"
    : timeline.isInGracePeriod
    ? `${timeline.graceDaysRemaining} grace day${timeline.graceDaysRemaining === 1 ? "" : "s"} left`
    : `Day ${timeline.daysElapsed} of ${timeline.totalDays}`;

  return (
    <section
      aria-label="Internship timeline"
      className="rounded-[16px] border border-[#E4DED7] bg-white p-5 sm:p-6"
    >
      {/* Aligned header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="space-y-0.5">
          <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#5468C4]">
            Timeline · {timeline.totalDays} days + 3-day grace
          </p>
          <p className="text-[13.5px] text-[#6B655F]">
            All dates calculated in India Standard Time (IST).
          </p>
        </div>

        <span
          className={cn(
            "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[12px] font-medium",
            timeline.isBeforeStart &&
              "border-[#5468C4]/30 bg-[#E8EFFF] text-[#39428F]",
            timeline.isInGracePeriod &&
              "border-[#D9A441]/55 bg-[#D9A441]/15 text-[#8A6214]",
            timeline.isAfterGrace &&
              "border-[#B23A2E]/40 bg-[#B23A2E]/10 text-[#B23A2E]",
            !timeline.isBeforeStart &&
              !timeline.isInGracePeriod &&
              !timeline.isAfterGrace &&
              "border-[#FF7448]/45 bg-[#FFE4D8] text-[#222222]"
          )}
        >
          {timeline.isBeforeStart ? (
            <CalendarClock className="h-3.5 w-3.5" aria-hidden="true" />
          ) : (
            <Clock className="h-3.5 w-3.5" aria-hidden="true" />
          )}
          <span>{statusText}</span>
        </span>
      </div>

      {/* Visual Segmented Bar */}
      <div className="mt-5">
        <div className="relative flex h-3.5 w-full overflow-hidden rounded-full bg-[#F1ECE6]">
          {/* Core Internship Span (subtle periwinkle track) */}
          <div
            aria-hidden="true"
            className="relative h-full bg-[#E8EFFF]"
            style={{ width: `${timeline.endMarkerPercent}%` }}
          >
            {/* Subtle 25/50/75 ruler ticks */}
            {[25, 50, 75].map((pct) => (
              <span
                key={pct}
                className="absolute top-0 bottom-0 w-px bg-[#5468C4]/20"
                style={{ left: `${pct}%` }}
              />
            ))}
          </div>

          {/* 3-day Grace Zone */}
          <div
            aria-hidden="true"
            className="h-full flex-1 border-l-2 border-[#222222]/35 bg-[#D9A441]/30"
          />

          {/* Active Progress Fill */}
          {progressWidth > 0 && (
            <div
              aria-hidden="true"
              className={cn(
                "absolute top-0 bottom-0 left-0 rounded-full transition-all duration-300",
                timeline.isInGracePeriod
                  ? "bg-[#D9A441]"
                  : timeline.isAfterGrace
                  ? "bg-[#B23A2E]/70"
                  : "bg-[#5468C4]"
              )}
              style={{ width: `${progressWidth}%` }}
            />
          )}
        </div>

        {/* Clean Bar Legend */}
        <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-[11px] font-medium text-[#6B655F]">
          <span>
            {shortFmt(timeline.startDate)} — Day 1
          </span>
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-[#5468C4]" />
              <span>{timeline.totalDays}-day build window</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-[#D9A441]" />
              <span>+3d grace window</span>
            </span>
          </div>
        </div>
      </div>

      {/* 4 Crisp Milestone Tiles */}
      <dl className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
        <div className="rounded-[12px] border border-[#E4DED7] bg-[#F8F5F1] px-3.5 py-3">
          <dt className="flex items-center gap-1.5 text-[10.5px] font-semibold uppercase tracking-[0.1em] text-[#6B655F]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#5468C4]" />
            <span>Start</span>
          </dt>
          <dd className="mt-1 font-mono text-[13.5px] font-semibold text-[#222222]">
            {shortFmt(timeline.startDate)}
          </dd>
          <p className="mt-0.5 text-[11px] text-[#6B655F]">
            {formatDisplayDate(timeline.startDate).split(",")[0]}
          </p>
        </div>

        <div className="rounded-[12px] border border-[#E4DED7] bg-[#F8F5F1] px-3.5 py-3">
          <dt className="flex items-center gap-1.5 text-[10.5px] font-semibold uppercase tracking-[0.1em] text-[#6B655F]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#FF7448]" />
            <span>Today (IST)</span>
          </dt>
          <dd className="mt-1 font-mono text-[13.5px] font-semibold text-[#222222]">
            {shortFmt(timeline.todayIst)}
          </dd>
          <p className="mt-0.5 text-[11px] text-[#6B655F]">
            {timeline.isBeforeStart
              ? `In ${daysUntilStart}d: starts`
              : `Day ${timeline.daysElapsed}`}
          </p>
        </div>

        <div className="rounded-[12px] border border-[#E4DED7] bg-[#F8F5F1] px-3.5 py-3">
          <dt className="flex items-center gap-1.5 text-[10.5px] font-semibold uppercase tracking-[0.1em] text-[#6B655F]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#222222]" />
            <span>End date</span>
          </dt>
          <dd className="mt-1 font-mono text-[13.5px] font-semibold text-[#222222]">
            {shortFmt(timeline.endDate)}
          </dd>
          <p className="mt-0.5 text-[11px] text-[#6B655F]">
            Day {timeline.totalDays}
          </p>
        </div>

        <div className="rounded-[12px] border border-[#D9A441]/40 bg-[#D9A441]/10 px-3.5 py-3">
          <dt className="flex items-center gap-1.5 text-[10.5px] font-semibold uppercase tracking-[0.1em] text-[#6B655F]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#D9A441]" />
            <span>Final submit</span>
          </dt>
          <dd className="mt-1 font-mono text-[13.5px] font-semibold text-[#222222]">
            {shortFmt(timeline.finalSubmissionDate)}
          </dd>
          <p className="mt-0.5 text-[11px] text-[#6B655F]">23:59 IST hard close</p>
        </div>
      </dl>
    </section>
  );
}
