export const REFERRAL_CODE_PATTERN = /^[A-Z0-9-]{4,20}$/;

const MOCK_REFERRAL_CODES: Record<string, string> = {
  "PARTNER-DEMO": "Demo Partner",
  "FRIEND-2026": "A friend",
};

export function normalizeReferralCode(input: string): string {
  return input.trim().toUpperCase();
}

export function isValidReferralCodePattern(code: string): boolean {
  return REFERRAL_CODE_PATTERN.test(normalizeReferralCode(code));
}

export async function validateReferralCode(
  code: string
): Promise<{ valid: boolean; label?: string }> {
  const normalized = normalizeReferralCode(code);
  if (!REFERRAL_CODE_PATTERN.test(normalized)) {
    return { valid: false };
  }

  // TODO: replace with server-side validation
  await new Promise((resolve) => setTimeout(resolve, 500));

  const label = MOCK_REFERRAL_CODES[normalized];
  if (!label) {
    return { valid: false };
  }

  return { valid: true, label };
}
