"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";
import type { PlanDays } from "@/content/programProjects";
import { getTodayIst } from "@/lib/dates";
import {
  buildEnrollmentForScenario,
  MOCK_STUDENT_PROFILE,
} from "@/lib/dashboard/mock-data";
import { deriveEnrollmentState } from "@/lib/dashboard/rules";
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

export function DashboardProvider({ children }: { children: React.ReactNode }) {
  const [previewMode, setPreviewModeState] =
    useState<DashboardPreviewMode>("payment_due");
  const [planDays, setPlanDaysState] = useState<PlanDays>(60);
  const [profile, setProfile] = useState<StudentProfile>(MOCK_STUDENT_PROFILE);
  const [customOverrides, setCustomOverrides] = useState<{
    submittedProject?: { projectId: string; repoUrl: string; notes?: string };
    paid?: boolean;
  }>({});

  const todayIst = useMemo(() => getTodayIst(), []);

  const isLoading = previewMode === "loading";
  const errorMessage =
    previewMode === "error"
      ? "We could not reach the dashboard records right now. Check your connection and try again."
      : null;

  const enrollment = useMemo<EnrollmentData | null>(() => {
    if (previewMode === "loading" || previewMode === "error") return null;
    const base = buildEnrollmentForScenario(
      previewMode,
      planDays,
      "full-stack-development",
      todayIst
    );
    if (!base) return null;

    let next = base;

    if (customOverrides.submittedProject) {
      const { projectId, repoUrl, notes } = customOverrides.submittedProject;
      next = {
        ...next,
        projects: next.projects.map((p) => {
          if (p.id !== projectId) return p;
          return {
            ...p,
            latestStatus: "under_evaluation",
            submissions: [
              ...p.submissions,
              {
                id: `sub-${p.id}-${p.submissions.length + 1}`,
                attempt: p.submissions.length + 1,
                repoUrl,
                notes,
                submittedAtIst: todayIst,
                submittedTimeLabel: "Just now (IST)",
                inTime: true,
              },
            ],
          };
        }),
      };
    }

    if (customOverrides.paid) {
      next = {
        ...next,
        paymentStatus: "paid",
        paymentReference: "PAY-MOCK-CONFIRMED",
      };
    }

    if (next.certificate) {
      next = {
        ...next,
        certificate: {
          ...next.certificate,
          recipientName: profile.certificateName,
        },
      };
    }

    return next;
  }, [previewMode, planDays, todayIst, customOverrides, profile.certificateName]);

  const derived = useMemo(
    () => deriveEnrollmentState(enrollment, todayIst),
    [enrollment, todayIst]
  );

  const setPreviewMode = useCallback((mode: DashboardPreviewMode) => {
    setCustomOverrides({});
    setPreviewModeState(mode);
  }, []);

  const setPlanDays = useCallback((days: PlanDays) => {
    setCustomOverrides({});
    setPlanDaysState(days);
  }, []);

  const retryLoad = useCallback(() => {
    setCustomOverrides({});
    setPreviewModeState("payment_due");
  }, []);

  const updateProfileCertificateName = useCallback((name: string) => {
    setProfile((prev) => ({ ...prev, certificateName: name.trim() || prev.fullName }));
  }, []);

  const recordMockSubmission = useCallback(
    (projectId: string, repoUrl: string, notes?: string) => {
      setCustomOverrides((prev) => ({
        ...prev,
        submittedProject: { projectId, repoUrl, notes },
      }));
    },
    []
  );

  const recordMockPaymentSuccess = useCallback(() => {
    setCustomOverrides((prev) => ({
      ...prev,
      paid: true,
    }));
  }, []);

  const value = useMemo<DashboardContextValue>(
    () => ({
      previewMode,
      planDays,
      todayIst,
      isLoading,
      errorMessage,
      profile,
      enrollment,
      derived,
      setPreviewMode,
      setPlanDays,
      retryLoad,
      updateProfileCertificateName,
      recordMockSubmission,
      recordMockPaymentSuccess,
    }),
    [
      previewMode,
      planDays,
      todayIst,
      isLoading,
      errorMessage,
      profile,
      enrollment,
      derived,
      setPreviewMode,
      setPlanDays,
      retryLoad,
      updateProfileCertificateName,
      recordMockSubmission,
      recordMockPaymentSuccess,
    ]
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
