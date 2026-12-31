import { getTodayIst } from "@/lib/dates";

const ISO_DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
const MIN_DOB_YEAR = 1920;

export function parseIsoDateParts(isoDate: string): {
  year: number;
  month: number;
  day: number;
} | null {
  if (!ISO_DATE_RE.test(isoDate)) return null;
  const [year, month, day] = isoDate.split("-").map(Number);
  const dt = new Date(Date.UTC(year, month - 1, day));
  if (
    dt.getUTCFullYear() !== year ||
    dt.getUTCMonth() !== month - 1 ||
    dt.getUTCDate() !== day
  ) {
    return null;
  }
  return { year, month, day };
}

/**
 * Validates that a YYYY-MM-DD date of birth is real, not in the future (IST),
 * and within a realistic range (1920..today, age >= 5 years).
 */
export function validateDobIst(
  dobIso: string,
  todayIst: string = getTodayIst()
): { valid: true } | { valid: false; reason: string } {
  const dob = parseIsoDateParts(dobIso);
  if (!dob) {
    return { valid: false, reason: "Please enter a valid date of birth." };
  }
  const today = parseIsoDateParts(todayIst);
  if (!today) {
    return { valid: false, reason: "Unable to validate date right now." };
  }
  if (dobIso > todayIst) {
    return { valid: false, reason: "Date of birth cannot be in the future." };
  }
  if (dob.year < MIN_DOB_YEAR) {
    return { valid: false, reason: "Please enter a realistic date of birth." };
  }
  const age = calculateAgeIst(dobIso, todayIst);
  if (age === null || age < 5 || age > 105) {
    return { valid: false, reason: "Please enter a realistic date of birth." };
  }
  return { valid: true };
}

/**
 * Computes exact age in full years from date_of_birth using IST date.
 * Always use this instead of trusting the stored profiles.is_under_18 flag.
 */
export function calculateAgeIst(
  dobIso: string,
  todayIst: string = getTodayIst()
): number | null {
  const dob = parseIsoDateParts(dobIso);
  const today = parseIsoDateParts(todayIst);
  if (!dob || !today) return null;

  let age = today.year - dob.year;
  const monthDiff = today.month - dob.month;
  if (monthDiff < 0 || (monthDiff === 0 && today.day < dob.day)) {
    age -= 1;
  }
  return age;
}

export function isUnder18Ist(
  dobIso: string | null | undefined,
  todayIst: string = getTodayIst()
): boolean {
  if (!dobIso) return true;
  const age = calculateAgeIst(dobIso, todayIst);
  return age === null || age < 18;
}
