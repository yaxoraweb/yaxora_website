import type { FieldSlug, PlanDays } from "@/content/programProjects";

export type ThemeCode = "T1" | "T2" | "T3" | "T4" | "T5" | "T6";

export type DashboardPrimaryState =
  | "no_internship"
  | "awaiting_confirmation"
  | "start_date_upcoming"
  | "active"
  | "under_evaluation"
  | "needs_changes"
  | "grace_period"
  | "closed_incomplete"
  | "payment_due"
  | "payment_processing"
  | "payment_failed"
  | "paid_waiting_end_date"
  | "certificate_ready";

export type DashboardPreviewMode = DashboardPrimaryState | "loading" | "error";

export type ProjectSubmissionStatus =
  | "not_submitted"
  | "under_evaluation"
  | "needs_changes"
  | "passed";

export type DerivedProjectStatus =
  | "locked"
  | "open"
  | "under_evaluation"
  | "needs_changes"
  | "passed"
  | "closed";

export type PaymentStatus =
  | "locked"
  | "due"
  | "processing"
  | "failed"
  | "paid";

export interface RequirementEvaluation {
  id: string;
  label: string;
  evidenceHint: string;
  met: boolean;
  feedback: string;
}

export interface SubmissionRecord {
  id: string;
  attempt: number;
  repoUrl: string;
  notes?: string;
  submittedAtIst: string; // ISO date YYYY-MM-DD in IST
  submittedTimeLabel: string; // e.g. "14:20 IST"
  inTime: boolean;
}

export interface EvaluationRecord {
  attempt: number;
  evaluatedAtIst: string;
  verdict: "passed" | "needs_changes";
  summary: string;
  requirements: RequirementEvaluation[];
}

export interface ProjectBriefData {
  id: string;
  order: number; // 1-indexed inside plan
  themeCode: ThemeCode;
  tierOrder: number; // 1..6
  tierName: string;
  code: string; // e.g. "FSD-01-T1"
  title: string;
  overview: string;
  starterRepoUrl: string;
  coreStack: string[];
  cumulativeStack: string[];
  alternatives: string[];
  requirements: {
    id: string;
    text: string;
    evidence: string;
  }[];
  deliverables: string[];
  submissions: SubmissionRecord[];
  evaluations: EvaluationRecord[];
  latestStatus: ProjectSubmissionStatus;
}

export interface EnrollmentCertificateData {
  id: string; // YX-26-XXXX-XXXX
  recipientName: string;
  domainSlug: FieldSlug;
  domainName: string;
  durationDays: PlanDays;
  tierName: string;
  startDate: string; // YYYY-MM-DD
  endDate: string; // YYYY-MM-DD
  issueDate: string; // YYYY-MM-DD
  verificationUrl: string;
  isSampleData: true;
}

export interface EnrollmentData {
  id: string;
  referenceCode: string;
  domainSlug: FieldSlug;
  domainName: string;
  planId: string;
  planDays: PlanDays;
  planTierName: string;
  planPriceInr: number;
  confirmed: boolean;
  startDate: string; // YYYY-MM-DD (IST)
  endDate: string; // YYYY-MM-DD (IST) — inclusive (start + planDays - 1)
  offerLetterRef: string;
  starterRepoUrl: string;
  projects: ProjectBriefData[];
  paymentStatus: Exclude<PaymentStatus, "locked">;
  paymentReference?: string;
  paymentAttemptedAt?: string;
  paymentErrorReason?: string;
  certificate?: EnrollmentCertificateData;
}

export interface StudentProfile {
  fullName: string;
  certificateName: string;
  studentCode: string;
  email: string;
  phone: string;
  country: string;
  state: string;
  gender: "male" | "female" | "prefer_not_to_say" | "";
  studentCategory: string;
  educationLevel: string;
  fieldOfStudy: string;
  college: string;
  graduationYear: string;
  githubUsername: string;
  githubProfileUrl: string;
  linkedinUrl: string;
  dateOfBirth: string;
}

export interface DerivedProjectState {
  project: ProjectBriefData;
  derivedStatus: DerivedProjectStatus;
  unlockReason: string;
  canSubmit: boolean;
  latestSubmission: SubmissionRecord | null;
  latestEvaluation: EvaluationRecord | null;
}

export interface TimelineMetrics {
  startDate: string;
  todayIst: string;
  endDate: string;
  finalSubmissionDate: string; // endDate + 3 days
  totalDays: number;
  daysElapsed: number;
  daysRemainingToEnd: number;
  graceDaysRemaining: number;
  isBeforeStart: boolean;
  isInGracePeriod: boolean;
  isAfterGrace: boolean;
  todayMarkerPercent: number; // 0..100 along start -> finalSubmissionDate
  endMarkerPercent: number; // position of endDate along start -> finalSubmissionDate
}

export interface NextAction {
  eyebrow: string;
  title: string;
  description: string;
  deadlineLabel: string;
  ctaLabel: string;
  ctaHref: string;
  secondaryLabel?: string;
  secondaryHref?: string;
}

export interface DerivedEnrollmentState {
  primaryState: DashboardPrimaryState;
  stateLabel: string;
  stateSummary: string;
  whereAmI: string;
  whatNext: string;
  byWhen: string;
  slotFree: boolean;
  allProjectsPassed: boolean;
  passedCount: number;
  totalProjects: number;
  inTimeSubmissionPending: boolean;
  paymentStatus: PaymentStatus;
  canOpenPayment: boolean;
  canDownloadCertificate: boolean;
  canSubmit: boolean;
  onboardingComplete: boolean;
  timeline: TimelineMetrics | null;
  projects: DerivedProjectState[];
  activeProject: DerivedProjectState | null;
  nextAction: NextAction;
}
