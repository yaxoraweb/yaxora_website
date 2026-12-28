import type { PlanDays } from "@/content/programProjects";
import { getTodayIst } from "@/lib/dates";
import {
  buildEnrollmentForScenario,
  MOCK_STUDENT_PROFILE,
  PAST_MOCK_CERTIFICATES,
} from "@/lib/dashboard/mock-data";
import { deriveEnrollmentState } from "@/lib/dashboard/rules";
import type {
  DashboardPreviewMode,
  DerivedEnrollmentState,
  EnrollmentData,
  StudentProfile,
} from "@/lib/dashboard/types";

export * from "@/lib/dashboard/types";
export * from "@/lib/dashboard/rules";
export { PREVIEW_MODE_OPTIONS, PAST_MOCK_CERTIFICATES } from "@/lib/dashboard/mock-data";

export interface DashboardSnapshot {
  todayIst: string;
  profile: StudentProfile;
  enrollment: EnrollmentData | null;
  derived: DerivedEnrollmentState;
}

const SIMULATED_DELAY_MS = 180;

function delay(ms = SIMULATED_DELAY_MS): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function getDashboardSnapshot(options?: {
  previewMode?: DashboardPreviewMode;
  planDays?: PlanDays;
  todayIst?: string;
}): Promise<DashboardSnapshot> {
  const mode = options?.previewMode ?? "active";
  const planDays = options?.planDays ?? 60;
  const todayIst = options?.todayIst ?? getTodayIst();

  if (mode === "loading") {
    await delay(10_000);
    throw new Error("Loading state timed out.");
  }

  await delay();

  if (mode === "error") {
    throw new Error("We could not load your dashboard right now. Please retry.");
  }

  const enrollment = buildEnrollmentForScenario(
    mode,
    planDays,
    "full-stack-development",
    todayIst
  );
  const derived = deriveEnrollmentState(enrollment, todayIst);

  return {
    todayIst,
    profile: { ...MOCK_STUDENT_PROFILE },
    enrollment,
    derived,
  };
}

export async function getStudentProfile(): Promise<StudentProfile> {
  await delay(100);
  return { ...MOCK_STUDENT_PROFILE };
}

export async function updateCertificateName(
  certificateName: string
): Promise<{ ok: true; certificateName: string }> {
  await delay(250);
  return { ok: true, certificateName: certificateName.trim() };
}

export async function submitProjectRepo(payload: {
  enrollmentId: string;
  projectId: string;
  repoUrl: string;
  notes?: string;
}): Promise<{ ok: true; submittedAtIst: string; repoUrl: string }> {
  await delay(320);
  return {
    ok: true,
    submittedAtIst: getTodayIst(),
    repoUrl: payload.repoUrl.trim(),
  };
}

export async function initiateCertificatePayment(payload: {
  enrollmentId: string;
  amountInr: number;
}): Promise<{ ok: true; reference: string; status: "paid" }> {
  await delay(450);
  return {
    ok: true,
    reference: `PAY-MOCK-${payload.amountInr}-${Date.now().toString().slice(-4)}`,
    status: "paid",
  };
}
