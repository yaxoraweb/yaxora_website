export interface EnrollmentPayload {
  fieldSlug: string;
  planDays: number;
  startDate: string;
  referralCode?: string;
  consentAcceptedAt: string;
  idempotencyKey: string;
}

export async function getEnrollmentStatus(): Promise<{ hasActive: boolean }> {
  const response = await fetch("/api/enrollments", {
    method: "GET",
    cache: "no-store",
  });

  if (!response.ok) {
    return { hasActive: false };
  }

  const data = (await response.json()) as { hasActive?: boolean };
  return { hasActive: Boolean(data.hasActive) };
}

export async function confirmEnrollment(
  payload: EnrollmentPayload
): Promise<{ ok: true; enrollmentId: string } | { ok: false; error?: string }> {
  const response = await fetch("/api/enrollments", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  const data = (await response.json().catch(() => null)) as
    | { ok?: boolean; enrollmentId?: string; referenceCode?: string; error?: string }
    | null;

  if (!response.ok || !data?.ok || !data.enrollmentId) {
    return {
      ok: false,
      error: data?.error || "Could not confirm your enrollment right now.",
    };
  }

  return {
    ok: true,
    enrollmentId: data.referenceCode || data.enrollmentId,
  };
}
