import type { Metadata } from "next";
import { redirect } from "next/navigation";
import React from "react";
import { DashboardProvider } from "@/components/dashboard/dashboard-provider";
import { DashboardShell } from "@/components/dashboard/dashboard-shell";
import { isUnder18Ist } from "@/lib/auth/age";
import { loadStudentDashboardSnapshot } from "@/lib/dashboard/server-loader";
import { createServerSupabaseClient } from "@/lib/supabase/server";

export const metadata: Metadata = {
  title: "Student Dashboard · YAXORA",
  description:
    "Track your YAXORA virtual internship build sheet, project submissions, requirement evaluations, and verifiable certificates.",
  robots: { index: false, follow: false },
};

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = await createServerSupabaseClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login?next=/dashboard");
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("date_of_birth, profile_completed")
    .eq("id", user.id)
    .maybeSingle();

  const isCompleteAdult = Boolean(
    profile?.profile_completed &&
      profile?.date_of_birth &&
      !isUnder18Ist(profile.date_of_birth)
  );

  if (!isCompleteAdult) {
    redirect("/onboarding?next=/dashboard");
  }

  // Strictly student's own RLS session — NEVER service_role
  const snapshot = await loadStudentDashboardSnapshot(
    supabase,
    user.id,
    user.email
  );

  return (
    <DashboardProvider initialSnapshot={snapshot}>
      <DashboardShell>{children}</DashboardShell>
    </DashboardProvider>
  );
}
