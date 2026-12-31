import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { ProfileSetupForm } from "@/components/auth/profile-setup-form";
import { isUnder18Ist } from "@/lib/auth/age";
import {
  applySelectionToTarget,
  buildAuthRedirectPath,
  sanitizeNextPath,
} from "@/lib/auth/redirect";
import { createServerSupabaseClient } from "@/lib/supabase/server";

export const metadata: Metadata = {
  title: "Complete Your Profile | YAXORA",
  description:
    "Confirm your date of birth and complete your YAXORA student profile.",
  robots: { index: false, follow: false },
};

export default async function OnboardingPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string; domain?: string; plan?: string }>;
}) {
  const params = await searchParams;
  const selection = {
    domain: params.domain ?? null,
    plan: params.plan ?? null,
  };
  const nextPath = sanitizeNextPath(params.next, "/dashboard");

  let userEmail: string | undefined;
  let userName: string | undefined;
  let initialStep: "dob" | "under_18" | "adult_profile" = "dob";
  let initialDob: string | null = null;

  const hasSupabaseEnv = Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  );

  if (hasSupabaseEnv) {
    const supabase = await createServerSupabaseClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      redirect(buildAuthRedirectPath("/login", nextPath, selection));
    }

    userEmail = user.email;
    const { data: profile } = await supabase
      .from("profiles")
      .select("full_name, certificate_name, date_of_birth, profile_completed")
      .eq("id", user.id)
      .maybeSingle();

    userName =
      profile?.certificate_name ||
      profile?.full_name ||
      (user.user_metadata?.full_name as string | undefined) ||
      undefined;

    if (profile?.date_of_birth) {
      initialDob = profile.date_of_birth;
      // Always compute age from date_of_birth in IST (never trust stored is_under_18)
      if (isUnder18Ist(profile.date_of_birth)) {
        initialStep = "under_18";
      } else if (profile.profile_completed) {
        redirect(applySelectionToTarget(nextPath, selection));
      } else {
        initialStep = "adult_profile";
      }
    } else {
      initialStep = "dob";
    }
  }

  return (
    <main className="bg-yaxora-grid flex min-h-screen items-center justify-center px-4 py-12 sm:px-6">
      <ProfileSetupForm
        userEmail={userEmail}
        userName={userName}
        nextPath={nextPath}
        domain={selection.domain}
        plan={selection.plan}
        initialStep={initialStep}
        initialDob={initialDob}
      />
    </main>
  );
}
