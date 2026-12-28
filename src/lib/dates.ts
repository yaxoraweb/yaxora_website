export const START_WINDOW_DAYS = 14;
export const START_WINDOW_INCLUDES_TODAY = true;

export interface StartDateOption {
  date: string; // YYYY-MM-DD in Asia/Kolkata
  weekday: string; // e.g. "Mon"
  dayNumber: string; // e.g. "5"
  month: string; // e.g. "Jan"
  tag?: "Today" | "Tomorrow";
}

function parseIsoDateUtc(isoDate: string): Date {
  const [y, m, d] = isoDate.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d));
}

function formatUtcDateToIso(date: Date): string {
  const y = date.getUTCFullYear();
  const m = String(date.getUTCMonth() + 1).padStart(2, "0");
  const d = String(date.getUTCDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

/**
 * Returns today's YYYY-MM-DD in India Standard Time (Asia/Kolkata),
 * independent of the device's local timezone.
 */
export function getTodayIst(now: Date = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(now);
}

/**
 * Adds deltaDays to a YYYY-MM-DD string using UTC math to avoid DST/timezone drift.
 */
export function addDaysToIsoDate(isoDate: string, deltaDays: number): string {
  const utc = parseIsoDateUtc(isoDate);
  utc.setUTCDate(utc.getUTCDate() + deltaDays);
  return formatUtcDateToIso(utc);
}

/**
 * Start day counts as day 1, so end = start + (planDays - 1) days.
 */
export function computeEndDate(startDate: string, planDays: number): string {
  return addDaysToIsoDate(startDate, planDays - 1);
}

/**
 * Formats YYYY-MM-DD as "Mon, 5 Jan 2027".
 */
export function formatDisplayDate(isoDate: string): string {
  const utc = parseIsoDateUtc(isoDate);
  return new Intl.DateTimeFormat("en-GB", {
    timeZone: "UTC",
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(utc);
}

/**
 * Returns START_WINDOW_DAYS selectable start dates in Asia/Kolkata.
 */
export function getStartDateOptions(now: Date = new Date()): StartDateOption[] {
  const todayIst = getTodayIst(now);
  const startOffset = START_WINDOW_INCLUDES_TODAY ? 0 : 1;
  const options: StartDateOption[] = [];

  const weekdayFmt = new Intl.DateTimeFormat("en-GB", {
    timeZone: "UTC",
    weekday: "short",
  });
  const dayFmt = new Intl.DateTimeFormat("en-GB", {
    timeZone: "UTC",
    day: "numeric",
  });
  const monthFmt = new Intl.DateTimeFormat("en-GB", {
    timeZone: "UTC",
    month: "short",
  });

  for (let i = 0; i < START_WINDOW_DAYS; i++) {
    const iso = addDaysToIsoDate(todayIst, startOffset + i);
    const utc = parseIsoDateUtc(iso);
    options.push({
      date: iso,
      weekday: weekdayFmt.format(utc),
      dayNumber: dayFmt.format(utc),
      month: monthFmt.format(utc),
      tag: i === 0 ? "Today" : i === 1 ? "Tomorrow" : undefined,
    });
  }

  return options;
}
