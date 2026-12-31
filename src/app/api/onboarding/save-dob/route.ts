import { NextResponse } from "next/server";
import { isUnder18Ist, validateDobIst } from "@/lib/auth/age";
import { createAdminSupabaseClient } from "@/lib/supabase/admin";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { z } from "zod";

const saveDobSchema = z.object({
  dateOfBirth: z
    .string()
    .trim()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Please select a valid date of birth."),
  confirmDob: z.boolean().refine((v) => v === true, {
    message: "Please confirm your date of birth. It cannot be changed later.",
  }),
});

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const parsed = saveDobSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error:
          parsed.error.issues[0]?.message ||
          "Please enter and confirm a valid date of birth.",
      },
      { status: 400 }
    );
  }

  const dobCheck = validateDobIst(parsed.data.dateOfBirth);
  if (!dobCheck.valid) {
    return NextResponse.json({ error: dobCheck.reason }, { status: 400 });
  }

  try {
    const supabase = await createServerSupabaseClient();
    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser();

    if (authError || !user) {
      return NextResponse.json(
        { error: "Your session has expired. Please sign in again." },
        { status: 401 }
      );
    }

    const admin = createAdminSupabaseClient();

    // Load current profile (don't overwrite an already-saved DOB)
    const { data: existing, error: fetchError } = await admin
      .from("profiles")
      .select("id, date_of_birth")
      .eq("id", user.id)
      .maybeSingle();

    if (fetchError || !existing) {
      return NextResponse.json(
        { error: "Profile record not found. Please sign in again." },
        { status: 404 }
      );
    }

    let authoritativeDob = existing.date_of_birth;

    if (!authoritativeDob) {
      const { data: saved, error: saveError } = await admin
        .from("profiles")
        .update({
          date_of_birth: parsed.data.dateOfBirth,
          updated_at: new Date().toISOString(),
        })
        .eq("id", user.id)
        .select("date_of_birth")
        .single();

      if (saveError || !saved?.date_of_birth) {
        return NextResponse.json(
          { error: saveError?.message || "Unable to save date of birth." },
          { status: 500 }
        );
      }
      authoritativeDob = saved.date_of_birth;
    }

    // Calculate age strictly on the server from the saved date_of_birth (IST)
    if (isUnder18Ist(authoritativeDob)) {
      // Sign out the session first, then delete the auth user (cascades profile & data)
      await supabase.auth.signOut().catch(() => {});

      // Safety cleanup of any non-cascading rows before deleting auth.users
      await admin.from("enrollments").delete().eq("user_id", user.id);
      const { error: deleteError } = await admin.auth.admin.deleteUser(user.id);

      if (deleteError) {
        return NextResponse.json(
          {
            ok: false,
            underage: true,
            deleted: false,
            error: "YAXORA is currently available to users 18 and older.",
          },
          { status: 403 }
        );
      }

      return NextResponse.json(
        {
          ok: false,
          underage: true,
          deleted: true,
          error: "YAXORA is currently available to users 18 and older.",
        },
        { status: 403 }
      );
    }

    return NextResponse.json(
      { ok: true, underage: false, dateOfBirth: authoritativeDob },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { error: "Unable to verify age right now. Please try again." },
      { status: 503 }
    );
  }
}
