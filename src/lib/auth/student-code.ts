import crypto from "node:crypto";
import { getTodayIst } from "@/lib/dates";

export const STUDENT_CODE_ALPHABET = "23456789ABCDEFGHJKMNPQRSTUVWXYZ";
export const CURRENT_POLICY_VERSION = "2026-12-v1";

/**
 * Generates a server-only student code in format YXS-YY-XXXXXX
 * using the ambiguity-safe alphabet 23456789ABCDEFGHJKMNPQRSTUVWXYZ.
 */
export function generateStudentCode(todayIst: string = getTodayIst()): string {
  const yy = todayIst.slice(2, 4);
  const alphabetLen = STUDENT_CODE_ALPHABET.length; // 31
  let suffix = "";

  // Rejection sampling prevents modulo bias
  while (suffix.length < 6) {
    const byte = crypto.randomBytes(1)[0];
    const limit = Math.floor(256 / alphabetLen) * alphabetLen;
    if (byte < limit) {
      suffix += STUDENT_CODE_ALPHABET[byte % alphabetLen];
    }
  }

  return `YXS-${yy}-${suffix}`;
}
