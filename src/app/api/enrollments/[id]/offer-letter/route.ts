import { NextResponse } from "next/server";
import { OFFER_LETTER_DISCLAIMER } from "@/lib/enrollment/access";
import { createServerSupabaseClient } from "@/lib/supabase/server";

export async function GET(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  if (!id) {
    return NextResponse.json({ error: "Enrollment ID is required." }, { status: 400 });
  }

  try {
    const supabase = await createServerSupabaseClient();
    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser();

    if (authError || !user) {
      return NextResponse.json({ error: "Please sign in to view your offer letter." }, { status: 401 });
    }

    // RLS enforces user_id = auth.uid(); explicit eq check adds defense in depth
    const { data: enrollment, error } = await supabase
      .from("enrollments")
      .select(`
        id,
        reference_code,
        offer_letter_ref,
        start_date,
        end_date,
        final_submission_date,
        duration_days_snapshot,
        price_inr_snapshot,
        status,
        confirmed_at,
        enrolled_at,
        internship_domains ( name, slug ),
        internship_plans ( project_count, internship_tiers ( name ) )
      `)
      .eq("id", id)
      .eq("user_id", user.id)
      .maybeSingle();

    if (error || !enrollment) {
      return NextResponse.json({ error: "Offer letter not found." }, { status: 404 });
    }

    const { data: profile } = await supabase
      .from("profiles")
      .select("certificate_name, full_name, student_code")
      .eq("id", user.id)
      .maybeSingle();

    const domainObj = Array.isArray(enrollment.internship_domains)
      ? enrollment.internship_domains[0]
      : enrollment.internship_domains;
    const planObj = Array.isArray(enrollment.internship_plans)
      ? enrollment.internship_plans[0]
      : enrollment.internship_plans;
    const tierObj = planObj?.internship_tiers
      ? Array.isArray(planObj.internship_tiers)
        ? planObj.internship_tiers[0]
        : planObj.internship_tiers
      : null;

    return NextResponse.json(
      {
        enrollmentId: enrollment.id,
        referenceCode: enrollment.reference_code,
        offerLetterRef: enrollment.offer_letter_ref,
        studentName: profile?.certificate_name || profile?.full_name || "Student",
        studentCode: profile?.student_code || null,
        domainName: domainObj?.name ?? "",
        durationDays: enrollment.duration_days_snapshot,
        tierName: tierObj?.name ?? "",
        projectCount: planObj?.project_count ?? null,
        startDate: enrollment.start_date,
        endDate: enrollment.end_date,
        finalSubmissionDate: enrollment.final_submission_date,
        certificateFeeInr: enrollment.price_inr_snapshot,
        issuedAt: enrollment.confirmed_at || enrollment.enrolled_at,
        status: enrollment.status,
        disclaimer: OFFER_LETTER_DISCLAIMER,
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { error: "Unable to load offer letter right now." },
      { status: 503 }
    );
  }
}
