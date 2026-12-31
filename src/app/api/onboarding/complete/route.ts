import { NextResponse } from "next/server";
import { isUnder18Ist, validateDobIst } from "@/lib/auth/age";
import {
  CURRENT_POLICY_VERSION,
  generateStudentCode,
} from "@/lib/auth/student-code";
import { createAdminSupabaseClient } from "@/lib/supabase/admin";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { adultOnboardingSchema } from "@/lib/validations/auth";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const parsed = adultOnboardingSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Please check your profile details.", issues: parsed.error.flatten() },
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
        { error: "Please sign in to complete onboarding." },
        { status: 401 }
      );
    }

    const admin = createAdminSupabaseClient();

    // Fetch authoritative profile state (compute age from DOB in IST, never trust stored is_under_18)
    const { data: profile, error: profError } = await admin
      .from("profiles")
      .select("id, date_of_birth, student_code, profile_completed")
      .eq("id", user.id)
      .maybeSingle();

    if (profError || !profile) {
      return NextResponse.json(
        { error: "Profile record not found. Please sign out and sign in again." },
        { status: 404 }
      );
    }

    if (!profile.date_of_birth) {
      return NextResponse.json(
        { error: "Please save your date of birth first." },
        { status: 400 }
      );
    }

    const dobCheck = validateDobIst(profile.date_of_birth);
    if (!dobCheck.valid) {
      return NextResponse.json({ error: dobCheck.reason }, { status: 400 });
    }

    if (isUnder18Ist(profile.date_of_birth)) {
      return NextResponse.json(
        { error: "Parental consent is required for students under 18." },
        { status: 403 }
      );
    }

    const acceptedAt = new Date().toISOString();

    // 1. Record Terms & Privacy consent server-side with policy version
    const { error: consentError } = await admin.from("student_consents").insert([
      {
        user_id: user.id,
        consent_type: "terms_of_service",
        policy_version: CURRENT_POLICY_VERSION,
        accepted: true,
        accepted_at: acceptedAt,
        metadata: { source: "onboarding" },
      },
      {
        user_id: user.id,
        consent_type: "privacy_policy",
        policy_version: CURRENT_POLICY_VERSION,
        accepted: true,
        accepted_at: acceptedAt,
        metadata: { source: "onboarding" },
      },
    ]);

    if (consentError) {
      return NextResponse.json(
        { error: "Unable to record policy acceptance. Please try again." },
        { status: 500 }
      );
    }

    // 2. Generate server-only student_code (YXS-YY-XXXXXX) with retry on collision
    let studentCode = profile.student_code;
    let updated = false;
    let lastError: string | null = null;

    const maxAttempts = studentCode ? 1 : 6;
    for (let attempt = 0; attempt < maxAttempts; attempt++) {
      const candidateCode = studentCode ?? generateStudentCode();

      const { data: updatedRow, error: updateError } = await admin
        .from("profiles")
        .update({
          certificate_name: parsed.data.certificateName,
          full_name: parsed.data.certificateName,
          country: parsed.data.country,
          student_category: parsed.data.studentCategory,
          education_level: parsed.data.educationLevel,
          field_of_study:
            parsed.data.studentCategory === "College Student"
              ? parsed.data.fieldOfStudy || null
              : null,
          institution_name: parsed.data.institutionName || null,
          phone_number: parsed.data.phoneNumber || null,
          github_username: parsed.data.githubUsername,
          student_code: candidateCode,
          terms_accepted_at: acceptedAt,
          privacy_policy_accepted_at: acceptedAt,
          profile_completed: true,
          updated_at: acceptedAt,
        })
        .eq("id", user.id)
        .select("id, student_code")
        .single();

      if (!updateError && updatedRow) {
        studentCode = updatedRow.student_code;
        updated = true;
        break;
      }

      // Retry only on unique constraint violation for student_code
      if (updateError?.code === "23505" && !profile.student_code) {
        lastError = updateError.message;
        continue;
      }

      lastError = updateError?.message ?? "Failed to update profile.";
      break;
    }

    if (!updated) {
      return NextResponse.json(
        { error: lastError || "Unable to complete onboarding right now." },
        { status: 500 }
      );
    }

    return NextResponse.json(
      { ok: true, studentCode },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { error: "Onboarding service is unavailable right now." },
      { status: 503 }
    );
  }
}
