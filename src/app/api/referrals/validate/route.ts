import { NextResponse } from "next/server";
import { z } from "zod";
import { createAdminSupabaseClient } from "@/lib/supabase/admin";

const referralSchema = z.object({
  code: z.string().trim().toUpperCase().regex(/^[A-Z0-9-]{4,20}$/),
});

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ valid: false }, { status: 400 });
  }

  const parsed = referralSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ valid: false }, { status: 200 });
  }

  try {
    // Server-side only: referral_codes table is not publicly readable via RLS.
    const admin = createAdminSupabaseClient();
    const { data, error } = await admin
      .from("referral_codes")
      .select("label, is_active, max_uses, used_count, expires_at")
      .eq("code", parsed.data.code)
      .maybeSingle();

    if (error || !data || !data.is_active) {
      return NextResponse.json({ valid: false }, { status: 200 });
    }

    if (data.expires_at && new Date(data.expires_at).getTime() <= Date.now()) {
      return NextResponse.json({ valid: false }, { status: 200 });
    }

    if (data.max_uses !== null && data.used_count >= data.max_uses) {
      return NextResponse.json({ valid: false }, { status: 200 });
    }

    return NextResponse.json({ valid: true, label: data.label }, { status: 200 });
  } catch {
    return NextResponse.json(
      { valid: false, error: "Referral validation unavailable." },
      { status: 503 }
    );
  }
}
