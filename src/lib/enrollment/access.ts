import { getTodayIst } from "@/lib/dates";

/**
 * Single shared project-unlock rule for both the Student Dashboard and
 * Submissions API so both layers always agree:
 *
 * - If startDate is in the future (startDate > todayIst), EVERY project stays locked.
 * - On/after startDate (startDate <= todayIst):
 *   - Project 1 (sequenceOrder === 1) is open.
 *   - Project N (N > 1) opens only after project N - 1 has passed.
 */
export function isProjectUnlockedIst(params: {
  sequenceOrder: number;
  startDate: string; // YYYY-MM-DD (IST)
  previousProjectPassed: boolean;
  todayIst?: string;
}): { unlocked: boolean; reason: string } {
  const todayIst = params.todayIst ?? getTodayIst();

  if (params.startDate > todayIst) {
    return {
      unlocked: false,
      reason: `Opens on your start date (${params.startDate} IST).`,
    };
  }

  if (params.sequenceOrder <= 1) {
    return {
      unlocked: true,
      reason: "Unlocked — ready to build and submit.",
    };
  }

  if (!params.previousProjectPassed) {
    return {
      unlocked: false,
      reason: `Complete and pass Project ${params.sequenceOrder - 1} to unlock.`,
    };
  }

  return {
    unlocked: true,
    reason: "Unlocked — ready to build and submit.",
  };
}

export const OFFER_LETTER_DISCLAIMER =
  "This offer letter confirms your enrollment in a self-paced, project-based virtual internship program offered by YAXORA. It does not constitute an offer of employment, creates no employer-employee relationship, and carries no stipend, salary, or monetary compensation.";
