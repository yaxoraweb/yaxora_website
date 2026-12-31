import { NextResponse } from "next/server";
import { z } from "zod";
import { isUnder18Ist, validateDobIst } from "@/lib/auth/age";
import { createServerSupabaseClient } from "@/lib/supabase/server";

const GITHUB_PROFILE_RE =
  /^https:\/\/(?:www\.)?github\.com\/([a-zA-Z0-9](?:[a-zA-Z0-9-]{0,37}[a-zA-Z0-9])?)\/?$/i;

const LINKEDIN_PROFILE_RE =
  /^https:\/\/(?:www\.)?linkedin\.com\/in\/[A-Za-z0-9-_%]+\/?$/i;

const updateProfileSchema = z.object({
  certificateName: z
    .string()
    .trim()
    .min(2, "Name must be at least 2 characters.")
    .max(100, "Name must be under 100 characters."),
  email: z
    .string()
    .trim()
    .toLowerCase()
    .email("Please enter a valid email address.")
    .optional(),
  dateOfBirth: z
    .string()
    .trim()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Please enter a valid date of birth.")
    .optional(),
  phone: z
    .string()
    .trim()
    .max(20)
    .refine(
      (v) => !v || /^[+\d\s()-]{7,20}$/.test(v),
      "Please enter a valid phone number."
    )
    .optional(),
  state: z.string().trim().max(80).optional(),
  gender: z.enum(["male", "female", "prefer_not_to_say"]).optional(),
  studentCategory: z
    .enum(["School Student", "College Student", "Other"])
    .optional(),
  educationLevel: z.string().trim().max(120).optional(),
  fieldOfStudy: z.string().trim().max(120).optional(),
  college: z.string().trim().max(120).optional(),
  graduationYear: z
    .string()
    .trim()
    .refine((v) => !v || /^\d{4}$/.test(v), "Enter a 4-digit graduation year.")
    .optional(),
  githubProfileUrl: z
    .string()
    .trim()
    .regex(
      GITHUB_PROFILE_RE,
      "Please enter a valid GitHub profile URL (e.g. https://github.com/username)."
    ),
  linkedinUrl: z
    .string()
    .trim()
    .refine(
      (v) => !v || LINKEDIN_PROFILE_RE.test(v),
      "Please enter a valid LinkedIn profile URL (e.g. https://www.linkedin.com/in/username)."
    )
    .optional(),
});

export async function PATCH(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const parsed = updateProfileSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Please check your profile fields." },
      { status: 400 }
    );
  }

  if (parsed.data.dateOfBirth) {
    const dobCheck = validateDobIst(parsed.data.dateOfBirth);
    if (!dobCheck.valid) {
      return NextResponse.json({ error: dobCheck.reason }, { status: 400 });
    }
    if (isUnder18Ist(parsed.data.dateOfBirth)) {
      return NextResponse.json(
        { error: "YAXORA is currently available to users 18 and older." },
        { status: 400 }
      );
    }
  }

  const ghMatch = GITHUB_PROFILE_RE.exec(parsed.data.githubProfileUrl);
  const extractedGhUsername = ghMatch ? ghMatch[1] : null;
  const canonicalGithubUrl = extractedGhUsername
    ? `https://github.com/${extractedGhUsername}`
    : parsed.data.githubProfileUrl;

  try {
    const supabase = await createServerSupabaseClient();
    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser();

    if (authError || !user) {
      return NextResponse.json(
        { error: "Please sign in to update your profile." },
        { status: 401 }
      );
    }

    // If email changed, request verification via Supabase Auth so login stays synced
    let emailChangePending = false;
    if (
      parsed.data.email &&
      user.email &&
      parsed.data.email !== user.email.toLowerCase()
    ) {
      const { error: emailErr } = await supabase.auth.updateUser({
        email: parsed.data.email,
      });
      if (emailErr) {
        return NextResponse.json(
          { error: emailErr.message || "Unable to update email address." },
          { status: 400 }
        );
      }
      emailChangePending = true;
    }

    const { data: updated, error } = await supabase
      .from("profiles")
      .update({
        certificate_name: parsed.data.certificateName,
        full_name: parsed.data.certificateName,
        ...(parsed.data.dateOfBirth
          ? { date_of_birth: parsed.data.dateOfBirth }
          : {}),
        phone_number: parsed.data.phone || null,
        country: "India",
        state: parsed.data.state || null,
        ...(parsed.data.gender ? { gender: parsed.data.gender } : {}),
        ...(parsed.data.studentCategory
          ? { student_category: parsed.data.studentCategory }
          : {}),
        education_level: parsed.data.educationLevel || null,
        field_of_study: parsed.data.fieldOfStudy || null,
        institution_name: parsed.data.college || null,
        graduation_year: parsed.data.graduationYear || null,
        github_username: extractedGhUsername,
        github_profile_url: canonicalGithubUrl,
        linkedin_url: parsed.data.linkedinUrl || null,
        updated_at: new Date().toISOString(),
      })
      .eq("id", user.id)
      .select("id")
      .maybeSingle();

    if (error || !updated) {
      return NextResponse.json(
        { error: error?.message || "Unable to save your profile right now." },
        { status: 400 }
      );
    }

    return NextResponse.json(
      {
        ok: true,
        emailChangePending,
        githubUsername: extractedGhUsername,
        githubProfileUrl: canonicalGithubUrl,
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { error: "Profile service is unavailable right now." },
      { status: 503 }
    );
  }
}
