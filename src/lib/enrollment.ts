export interface EnrollmentPayload {
  fieldSlug: string;
  planDays: number;
  startDate: string;
  referralCode?: string;
  consentAcceptedAt: string;
  idempotencyKey: string;
}

export async function getEnrollmentStatus(): Promise<{ hasActive: boolean }> {
  // TODO: replace with a Supabase query
  return { hasActive: false };
}

export async function confirmEnrollment(
  _payload: EnrollmentPayload
): Promise<{ ok: true; enrollmentId: string } | { ok: false }> {
  // TODO: replace with a Supabase insert; the idempotency key prevents double enrollments on refresh or double-click.
  await new Promise((resolve) => setTimeout(resolve, 900));
  return {
    ok: true,
    enrollmentId: `ENR-${Math.random().toString(36).slice(2, 8).toUpperCase()}`,
  };
}
