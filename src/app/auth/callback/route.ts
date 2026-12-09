import { NextResponse } from "next/server";
import { createServerSupabaseClient } from "@/lib/supabase/server";

export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get("code");
  const next = searchParams.get("next") ?? "/onboarding";
  const safeNext = next.startsWith("/") ? next : "/onboarding";

  if (!code) {
    return NextResponse.redirect(`${origin}/login?error=missing_code`);
  }

  try {
    const supabase = await createServerSupabaseClient();
    const { data, error } = await supabase.auth.exchangeCodeForSession(code);

    if (error || !data.user) {
      return NextResponse.redirect(`${origin}/login?error=auth_callback_failed`);
    }

    // Check if the student has already completed their profile
    const { data: profile } = await supabase
      .from("profiles")
      .select("profile_completed")
      .eq("id", data.user.id)
      .maybeSingle();

    if (profile?.profile_completed) {
      const target = safeNext === "/onboarding" ? "/" : safeNext;
      return NextResponse.redirect(`${origin}${target}`);
    }

    const onboardingUrl =
      safeNext !== "/onboarding"
        ? `/onboarding?next=${encodeURIComponent(safeNext)}`
        : "/onboarding";
    return NextResponse.redirect(`${origin}${onboardingUrl}`);
  } catch {
    return NextResponse.redirect(`${origin}/login?error=auth_unavailable`);
  }
}
