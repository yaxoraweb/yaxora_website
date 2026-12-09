import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { ProfileSetupForm } from "@/components/auth/profile-setup-form";
import { createServerSupabaseClient } from "@/lib/supabase/server";

export const metadata: Metadata = {
  title: "Complete Your Profile | YAXORA",
  description:
    "Set up your YAXORA student profile with your education level and country.",
};

export default async function OnboardingPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string }>;
}) {
  const params = await searchParams;
  const nextPath =
    params.next && params.next.startsWith("/") ? params.next : "/";

  let userEmail: string | undefined;
  let userName: string | undefined;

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
      redirect(`/login?next=${encodeURIComponent(nextPath)}`);
    }

    userEmail = user.email;
    userName = (user.user_metadata?.full_name as string | undefined) ?? undefined;
  }

  return (
    <main className="bg-yaxora-grid flex min-h-screen items-center justify-center px-4 py-12 sm:px-6">
      <ProfileSetupForm
        userEmail={userEmail}
        userName={userName}
        nextPath={nextPath}
      />
    </main>
  );
}
