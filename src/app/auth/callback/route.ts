import { NextResponse } from "next/server";
import { isUnder18Ist } from "@/lib/auth/age";
import {
  applySelectionToTarget,
  buildAuthRedirectPath,
  sanitizeNextPath,
} from "@/lib/auth/redirect";
import { createServerSupabaseClient } from "@/lib/supabase/server";

export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get("code");
  const oauthError = searchParams.get("error");
  const type = searchParams.get("type");
  const selection = {
    domain: searchParams.get("domain"),
    plan: searchParams.get("plan"),
  };
  const nextPath = sanitizeNextPath(searchParams.get("next"), "/onboarding");

  if (oauthError) {
    const mapped =
      oauthError === "access_denied" ? "google_cancelled" : "auth_callback_failed";
    return NextResponse.redirect(`${origin}/login?error=${mapped}`);
  }

  if (!code) {
    return NextResponse.redirect(`${origin}/login?error=missing_code`);
  }

  try {
    const supabase = await createServerSupabaseClient();
    const { data, error } = await supabase.auth.exchangeCodeForSession(code);

    if (error || !data.user) {
      return NextResponse.redirect(`${origin}/login?error=auth_callback_failed`);
    }

    // Handle password recovery links
    if (type === "recovery" || nextPath.startsWith("/reset-password")) {
      return NextResponse.redirect(`${origin}/reset-password`);
    }

    // Check profile completeness using date_of_birth in IST (never trust stored is_under_18)
    const { data: profile } = await supabase
      .from("profiles")
      .select("date_of_birth, profile_completed")
      .eq("id", data.user.id)
      .maybeSingle();

    const isCompleteAdult = Boolean(
      profile?.profile_completed &&
        profile?.date_of_birth &&
        !isUnder18Ist(profile.date_of_birth)
    );

    if (isCompleteAdult) {
      const target =
        nextPath === "/onboarding"
          ? applySelectionToTarget("/dashboard", selection)
          : applySelectionToTarget(nextPath, selection);
      return NextResponse.redirect(`${origin}${target}`);
    }

    const onboardingTarget = buildAuthRedirectPath(
      "/onboarding",
      nextPath === "/onboarding" ? "/dashboard" : nextPath,
      selection
    );
    return NextResponse.redirect(`${origin}${onboardingTarget}`);
  } catch {
    return NextResponse.redirect(`${origin}/login?error=auth_unavailable`);
  }
}
