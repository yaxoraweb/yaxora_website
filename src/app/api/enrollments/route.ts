import { NextResponse } from "next/server";
import { z } from "zod";
import { addDaysToIsoDate, getTodayIst } from "@/lib/dates";
import { createAdminSupabaseClient } from "@/lib/supabase/admin";
import { createServerSupabaseClient } from "@/lib/supabase/server";

const enrollmentSchema = z.object({
  fieldSlug: z.string().trim().min(2).max(80),
  planDays: z.number().int().refine((d) => [15, 30, 45, 60, 90, 180].includes(d), {
    message: "Invalid plan duration.",
  }),
  startDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Invalid start date format."),
  referralCode: z.string().trim().toUpperCase().optional(),
  consentAcceptedAt: z.string().min(1, "Terms confirmation is required."),
  idempotencyKey: z.string().trim().min(8).max(120),
});

interface AtomicEnrollmentResult {
  ok: boolean;
  idempotent_replay?: boolean;
  enrollment_id?: string;
  reference_code?: string;
  offer_letter_ref?: string;
  start_date?: string;
  end_date?: string;
  final_submission_date?: string;
  price_inr?: number;
  projects_allocated?: number;
  status?: string;
}

function mapRpcError(code: string | undefined, message: string): { status: number; error: string } {
  const clean = message.replace(/^[A-Z_]+:\s*/, "");

  if (code === "23505") {
    return { status: 409, error: "You already have an active internship enrollment." };
  }
  if (message.startsWith("AGE_RESTRICTED:")) {
    return { status: 403, error: clean };
  }
  if (message.startsWith("DOB_REQUIRED:") || message.startsWith("PROFILE_INCOMPLETE:")) {
    return { status: 403, error: clean };
  }
  if (
    message.startsWith("INVALID_START_DATE:") ||
    message.startsWith("INVALID_REFERRAL:") ||
    message.startsWith("REFERRAL_EXPIRED:") ||
    message.startsWith("REFERRAL_EXHAUSTED:") ||
    message.startsWith("CONSENT_REQUIRED:") ||
    message.startsWith("INVALID_IDEMPOTENCY_KEY:")
  ) {
    return { status: 400, error: clean };
  }
  if (
    message.startsWith("DOMAIN_NOT_FOUND:") ||
    message.startsWith("PLAN_NOT_FOUND:") ||
    message.startsWith("PROFILE_NOT_FOUND:")
  ) {
    return { status: 404, error: clean };
  }
  if (message.startsWith("PROJECT_ALLOCATION_MISMATCH:")) {
    return { status: 500, error: "Unable to allocate projects for this program right now." };
  }
  return { status: 500, error: "Could not create enrollment right now." };
}

export async function GET() {
  try {
    const supabase = await createServerSupabaseClient();
    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser();

    if (authError || !user) {
      return NextResponse.json({ authenticated: false, hasActive: false }, { status: 200 });
    }

    const { data, error } = await supabase
      .from("enrollments")
      .select("id, reference_code, offer_letter_ref, status, start_date, end_date, final_submission_date")
      .eq("user_id", user.id)
      .in("status", ["awaiting_confirmation", "active", "grace_period"])
      .maybeSingle();

    if (error) {
      return NextResponse.json({ error: "Unable to check enrollment status." }, { status: 500 });
    }

    return NextResponse.json(
      { authenticated: true, hasActive: Boolean(data), activeEnrollment: data ?? null },
      { status: 200 }
    );
  } catch {
    return NextResponse.json({ error: "Enrollment service unavailable." }, { status: 503 });
  }
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON payload." }, { status: 400 });
  }

  const parsed = enrollmentSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        error: parsed.error.issues[0]?.message || "Invalid enrollment details.",
        issues: parsed.error.flatten(),
      },
      { status: 400 }
    );
  }

  // Fast pre-check for 14-day IST window (also strictly enforced inside the DB function)
  const todayIst = getTodayIst();
  const maxStartIst = addDaysToIsoDate(todayIst, 13);
  if (parsed.data.startDate < todayIst || parsed.data.startDate > maxStartIst) {
    return NextResponse.json(
      { ok: false, error: "Start date must be within the next 14 days (IST)." },
      { status: 400 }
    );
  }

  try {
    const supabase = await createServerSupabaseClient();
    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser();

    if (authError || !user) {
      return NextResponse.json(
        { ok: false, error: "Please sign in to confirm your enrollment." },
        { status: 401 }
      );
    }

    const admin = createAdminSupabaseClient();

    // Single atomic transaction: enrollment + project allocation + referral redemption
    const { data, error } = await admin.rpc("create_enrollment_atomic", {
      p_user_id: user.id,
      p_field_slug: parsed.data.fieldSlug,
      p_plan_days: parsed.data.planDays,
      p_start_date: parsed.data.startDate,
      p_referral_code: parsed.data.referralCode || null,
      p_consent_accepted_at: parsed.data.consentAcceptedAt,
      p_idempotency_key: parsed.data.idempotencyKey,
    });

    if (error || !data) {
      const mapped = mapRpcError(error?.code, error?.message ?? "");
      return NextResponse.json({ ok: false, error: mapped.error }, { status: mapped.status });
    }

    const result = data as AtomicEnrollmentResult;

    return NextResponse.json(
      {
        ok: true,
        enrollmentId: result.enrollment_id,
        referenceCode: result.reference_code,
        offerLetterRef: result.offer_letter_ref,
        startDate: result.start_date,
        endDate: result.end_date,
        finalSubmissionDate: result.final_submission_date,
        priceInr: result.price_inr,
        status: result.status,
        idempotentReplay: Boolean(result.idempotent_replay),
      },
      { status: result.idempotent_replay ? 200 : 201 }
    );
  } catch {
    return NextResponse.json(
      { ok: false, error: "Enrollment service is unavailable." },
      { status: 503 }
    );
  }
}
