export const REFERRAL_CODE_PATTERN = /^[A-Z0-9-]{4,20}$/;

export function normalizeReferralCode(input: string): string {
  return input.trim().toUpperCase();
}

export function isValidReferralCodePattern(code: string): boolean {
  return REFERRAL_CODE_PATTERN.test(normalizeReferralCode(code));
}

/**
 * Validates a referral code server-side via POST /api/referrals/validate.
 * Never exposes the full referral_codes table to the browser.
 */
export async function validateReferralCode(
  code: string
): Promise<{ valid: boolean; label?: string }> {
  const normalized = normalizeReferralCode(code);
  if (!REFERRAL_CODE_PATTERN.test(normalized)) {
    return { valid: false };
  }

  const response = await fetch("/api/referrals/validate", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ code: normalized }),
  });

  if (!response.ok) {
    return { valid: false };
  }

  const data = (await response.json()) as { valid: boolean; label?: string };
  return data.valid ? { valid: true, label: data.label } : { valid: false };
}
