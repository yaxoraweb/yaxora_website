"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useMemo,
} from "react";
import { useRouter } from "next/navigation";
import type { PlanDays } from "@/content/programProjects";
import type { LiveDashboardSnapshot } from "@/lib/dashboard/server-loader";
import type {
  DashboardPreviewMode,
  DerivedEnrollmentState,
  EnrollmentData,
  StudentProfile,
} from "@/lib/dashboard/types";

interface DashboardContextValue {
  previewMode: DashboardPreviewMode;
  planDays: PlanDays;
  todayIst: string;
  isLoading: boolean;
  errorMessage: string | null;
  profile: StudentProfile;
  enrollment: EnrollmentData | null;
  derived: DerivedEnrollmentState;
  setPreviewMode: (mode: DashboardPreviewMode) => void;
  setPlanDays: (days: PlanDays) => void;
  retryLoad: () => void;
  updateProfileCertificateName: (name: string) => void;
  recordMockSubmission: (projectId: string, repoUrl: string, notes?: string) => void;
  recordMockPaymentSuccess: () => void;
}

const DashboardContext = createContext<DashboardContextValue | null>(null);

/**
 * Live dashboard context backed strictly by server-loaded Supabase data
 * queried under the student's own RLS session (never service_role).
 * Zero mock data or dev preview scenarios.
 */
export function DashboardProvider({
  initialSnapshot,
  children,
}: {
  initialSnapshot: LiveDashboardSnapshot;
  children: React.ReactNode;
}) {
  const router = useRouter();

  const refresh = useCallback(() => {
    router.refresh();
  }, [router]);

  const noop = useCallback(() => {}, []);

  const value = useMemo<DashboardContextValue>(
    () => ({
      previewMode: initialSnapshot.derived.primaryState,
      planDays: (initialSnapshot.enrollment?.planDays ?? 15) as PlanDays,
      todayIst: initialSnapshot.todayIst,
      isLoading: false,
      errorMessage: null,
      profile: initialSnapshot.profile,
      enrollment: initialSnapshot.enrollment,
      derived: initialSnapshot.derived,
      setPreviewMode: noop,
      setPlanDays: noop,
      retryLoad: refresh,
      updateProfileCertificateName: refresh,
      recordMockSubmission: refresh,
      recordMockPaymentSuccess: refresh,
    }),
    [initialSnapshot, noop, refresh]
  );

  return (
    <DashboardContext.Provider value={value}>
      {children}
    </DashboardContext.Provider>
  );
}

export function useDashboard(): DashboardContextValue {
  const ctx = useContext(DashboardContext);
  if (!ctx) {
    throw new Error("useDashboard must be used within DashboardProvider");
  }
  return ctx;
}
