import type { Metadata } from "next";
import { redirect } from "next/navigation";
import React from "react";
import { DashboardProvider } from "@/components/dashboard/dashboard-provider";
import { DashboardShell } from "@/components/dashboard/dashboard-shell";
import { isUnder18Ist } from "@/lib/auth/age";
import {
  DASHBOARD_ENROLLMENT_SELECT,
  DASHBOARD_PROFILE_SELECT,
  loadStudentDashboardSnapshot,
  type LoadedDashboardProfileRow,
} from "@/lib/dashboard/server-loader";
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

  // Fetch profile & latest enrollment in parallel (eliminates duplicate queries)
  const [profileRes, enrollmentRes] = await Promise.all([
    supabase
      .from("profiles")
      .select(DASHBOARD_PROFILE_SELECT)
      .eq("id", user.id)
      .maybeSingle(),
    supabase
      .from("enrollments")
      .select(DASHBOARD_ENROLLMENT_SELECT)
      .eq("user_id", user.id)
      .order("created_at", { ascending: false })
      .limit(1)
      .maybeSingle(),
  ]);

  const profileRow = profileRes.data as LoadedDashboardProfileRow | null;

  const isCompleteAdult = Boolean(
    profileRow?.profile_completed &&
      profileRow?.date_of_birth &&
      !isUnder18Ist(profileRow.date_of_birth)
  );

  if (!isCompleteAdult) {
    redirect("/onboarding?next=/dashboard");
  }

  // Strictly student's own RLS session — NEVER service_role
  const snapshot = await loadStudentDashboardSnapshot(
    supabase,
    user.id,
    user.email,
    {
      profileRow,
      enrollmentRow: (enrollmentRes.data as Record<string, unknown> | null) ?? null,
    }
  );

  return (
    <DashboardProvider initialSnapshot={snapshot}>
      <DashboardShell>{children}</DashboardShell>
    </DashboardProvider>
  );
}
