import type { SupabaseClient } from "@supabase/supabase-js";
import type { FieldSlug, PlanDays } from "@/content/programProjects";
import { getTodayIst } from "@/lib/dates";
import { isProjectUnlockedIst } from "@/lib/enrollment/access";
import { deriveEnrollmentState } from "@/lib/dashboard/rules";
import type {
  DerivedEnrollmentState,
  EnrollmentData,
  EvaluationRecord,
  ProjectBriefData,
  ProjectSubmissionStatus,
  StudentProfile,
  SubmissionRecord,
  ThemeCode,
} from "@/lib/dashboard/types";

export interface LiveDashboardSnapshot {
  todayIst: string;
  profile: StudentProfile;
  enrollment: EnrollmentData | null;
  derived: DerivedEnrollmentState;
}

function mapSubmissionStatus(epStatus: string): ProjectSubmissionStatus {
  if (epStatus === "passed") return "passed";
  if (epStatus === "needs_changes") return "needs_changes";
  if (epStatus === "under_evaluation") return "under_evaluation";
  return "not_submitted";
}

function formatIstTimeLabel(isoTimestamp: string): string {
  try {
    return (
      new Intl.DateTimeFormat("en-IN", {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      }).format(new Date(isoTimestamp)) + " IST"
    );
  } catch {
    return "IST";
  }
}

/**
 * Loads the student's dashboard snapshot using ONLY the student's own
 * authenticated RLS Supabase client (NEVER service_role), guaranteeing
 * unpaid evaluation_reports can never reach the browser.
 */
export async function loadStudentDashboardSnapshot(
  supabase: SupabaseClient,
  userId: string,
  userEmail?: string
): Promise<LiveDashboardSnapshot> {
  const todayIst = getTodayIst();

  // 1. Load student profile (own row only via RLS)
  const { data: profileRow } = await supabase
    .from("profiles")
    .select(
      "full_name, certificate_name, student_code, email, phone_number, country, state, gender, student_category, education_level, field_of_study, institution_name, graduation_year, github_username, github_profile_url, linkedin_url, date_of_birth"
    )
    .eq("id", userId)
    .maybeSingle();

  const ghUser = profileRow?.github_username || "";
  const profile: StudentProfile = {
    fullName: profileRow?.full_name || "Student",
    certificateName:
      profileRow?.certificate_name || profileRow?.full_name || "Student",
    studentCode: profileRow?.student_code || "",
    email: profileRow?.email || userEmail || "",
    phone: profileRow?.phone_number || "",
    country: "India",
    state: profileRow?.state || "",
    gender:
      profileRow?.gender === "male" ||
      profileRow?.gender === "female" ||
      profileRow?.gender === "prefer_not_to_say"
        ? profileRow.gender
        : "",
    studentCategory: profileRow?.student_category || "",
    educationLevel: profileRow?.education_level || "",
    fieldOfStudy: profileRow?.field_of_study || "",
    college: profileRow?.institution_name || "",
    graduationYear: profileRow?.graduation_year || "",
    githubUsername: ghUser,
    githubProfileUrl:
      profileRow?.github_profile_url ||
      (ghUser ? `https://github.com/${ghUser}` : ""),
    linkedinUrl: profileRow?.linkedin_url || "",
    dateOfBirth: profileRow?.date_of_birth || "",
  };

  // 2. Load most recent enrollment (active/grace prioritized via created_at desc)
  const { data: enrRow } = await supabase
    .from("enrollments")
    .select(`
      id,
      reference_code,
      offer_letter_ref,
      start_date,
      end_date,
      final_submission_date,
      duration_days_snapshot,
      price_inr_snapshot,
      status,
      confirmed_at,
      internship_domains ( slug, name ),
      internship_plans ( slug, days, price_inr, internship_tiers ( name ) )
    `)
    .eq("user_id", userId)
    .order("created_at", { ascending: false })
    .limit(1)
    .maybeSingle();

  if (!enrRow) {
    return {
      todayIst,
      profile,
      enrollment: null,
      derived: deriveEnrollmentState(null, todayIst),
    };
  }

  // 3. Load enrollment projects, submissions, evaluations, payments & certificate via RLS
  const [epsRes, subsRes, evalsRes, payRes, certRes] = await Promise.all([
    supabase
      .from("enrollment_projects")
      .select(`
        id,
        sequence_order,
        status,
        projects (
          id,
          code,
          theme_code,
          title,
          overview,
          starter_repo_url,
          core_stack,
          alternatives,
          deliverables,
          internship_tiers ( tier_order, name ),
          project_requirements ( id, req_code, sort_order, requirement_text, evidence_hint )
        )
      `)
      .eq("enrollment_id", enrRow.id)
      .order("sequence_order", { ascending: true }),
    supabase
      .from("submissions")
      .select(
        "id, enrollment_project_id, attempt_number, repo_url, commit_sha, notes, submitted_at, submitted_at_ist, in_time, status"
      )
      .eq("enrollment_id", enrRow.id)
      .order("attempt_number", { ascending: true }),
    supabase
      .from("evaluations")
      .select(`
        id,
        submission_id,
        enrollment_project_id,
        attempt_number,
        verdict,
        status,
        evaluated_at_ist,
        evaluation_requirement_results ( project_requirement_id, req_code, verdict, feedback )
      `)
      .in("status", ["completed", "queued", "running"]),
    supabase
      .from("payments")
      .select("id, status, gateway_payment_id, failure_reason, paid_at")
      .eq("enrollment_id", enrRow.id)
      .order("created_at", { ascending: false })
      .limit(1)
      .maybeSingle(),
    supabase
      .from("certificates")
      .select(
        "certificate_id, recipient_name, domain_slug, domain_name, duration_days, tier_name, start_date, end_date, issue_date, status"
      )
      .eq("enrollment_id", enrRow.id)
      .eq("status", "issued")
      .maybeSingle(),
  ]);

  const subsByEp = new Map<string, SubmissionRecord[]>();
  for (const s of subsRes.data ?? []) {
    const list = subsByEp.get(s.enrollment_project_id) ?? [];
    list.push({
      id: s.id,
      attempt: s.attempt_number,
      repoUrl: s.repo_url,
      notes: s.notes ?? undefined,
      submittedAtIst: s.submitted_at_ist,
      submittedTimeLabel: `${formatIstTimeLabel(s.submitted_at)}${s.commit_sha ? ` · ${s.commit_sha.slice(0, 7)}` : ""}`,
      inTime: Boolean(s.in_time),
    });
    subsByEp.set(s.enrollment_project_id, list);
  }

  const evalsByEp = new Map<string, EvaluationRecord[]>();
  for (const ev of evalsRes.data ?? []) {
    if (ev.status !== "completed" || !ev.verdict) continue;
    const list = evalsByEp.get(ev.enrollment_project_id) ?? [];
    const reqResults = Array.isArray(ev.evaluation_requirement_results)
      ? ev.evaluation_requirement_results
      : [];
    list.push({
      attempt: ev.attempt_number,
      evaluatedAtIst: ev.evaluated_at_ist || todayIst,
      verdict: ev.verdict as "passed" | "needs_changes",
      summary:
        ev.verdict === "passed"
          ? "All required project checks passed."
          : "Some requirements need changes before this project can pass.",
      requirements: reqResults.map((r) => ({
        id: r.req_code,
        label: r.req_code,
        evidenceHint: "",
        met: r.verdict === "MET",
        feedback: r.feedback,
      })),
    });
    evalsByEp.set(ev.enrollment_project_id, list);
  }

  const epRows = epsRes.data ?? [];
  const projects: ProjectBriefData[] = epRows.map((ep, idx) => {
    const proj = Array.isArray(ep.projects) ? ep.projects[0] : ep.projects;
    const tier = proj?.internship_tiers
      ? Array.isArray(proj.internship_tiers)
        ? proj.internship_tiers[0]
        : proj.internship_tiers
      : null;
    const reqs = Array.isArray(proj?.project_requirements)
      ? [...proj.project_requirements].sort((a, b) => a.sort_order - b.sort_order)
      : [];

    // Use the shared IST rule so dashboard & submissions always agree
    const prevPassed = idx === 0 ? true : epRows[idx - 1]?.status === "passed";
    const unlock = isProjectUnlockedIst({
      sequenceOrder: ep.sequence_order,
      startDate: enrRow.start_date,
      previousProjectPassed: prevPassed,
      todayIst,
    });
    void unlock;

    return {
      id: ep.id,
      order: ep.sequence_order,
      themeCode: (proj?.theme_code || "T1") as ThemeCode,
      tierOrder: tier?.tier_order ?? ep.sequence_order,
      tierName: tier?.name || "",
      code: proj?.code || "",
      title: proj?.title || "",
      overview: proj?.overview || "",
      starterRepoUrl: proj?.starter_repo_url || "",
      coreStack: proj?.core_stack ?? [],
      cumulativeStack: proj?.core_stack ?? [],
      alternatives: proj?.alternatives ?? [],
      requirements: reqs.map((r) => ({
        id: r.req_code,
        text: r.requirement_text,
        evidence: r.evidence_hint,
      })),
      deliverables: proj?.deliverables ?? [],
      submissions: subsByEp.get(ep.id) ?? [],
      evaluations: evalsByEp.get(ep.id) ?? [],
      latestStatus: mapSubmissionStatus(ep.status),
    };
  });

  const domainObj = Array.isArray(enrRow.internship_domains)
    ? enrRow.internship_domains[0]
    : enrRow.internship_domains;
  const planObj = Array.isArray(enrRow.internship_plans)
    ? enrRow.internship_plans[0]
    : enrRow.internship_plans;
  const tierObj = planObj?.internship_tiers
    ? Array.isArray(planObj.internship_tiers)
      ? planObj.internship_tiers[0]
      : planObj.internship_tiers
    : null;

  const payRow = payRes.data;
  const paymentStatus: EnrollmentData["paymentStatus"] =
    payRow?.status === "paid"
      ? "paid"
      : payRow?.status === "processing"
        ? "processing"
        : payRow?.status === "failed"
          ? "failed"
          : "due";

  const certRow = certRes.data;
  const baseUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://yaxora.in").replace(
    /\/+$/,
    ""
  );

  const enrollment: EnrollmentData = {
    id: enrRow.id,
    referenceCode: enrRow.reference_code,
    domainSlug: (domainObj?.slug || "full-stack-development") as FieldSlug,
    domainName: domainObj?.name || "",
    planId: planObj?.slug || "",
    planDays: (enrRow.duration_days_snapshot || 15) as PlanDays,
    planTierName: tierObj?.name || "",
    planPriceInr: enrRow.price_inr_snapshot,
    confirmed: Boolean(enrRow.confirmed_at),
    startDate: enrRow.start_date,
    endDate: enrRow.end_date,
    offerLetterRef: enrRow.offer_letter_ref,
    starterRepoUrl: "",
    projects,
    paymentStatus,
    paymentReference: payRow?.gateway_payment_id ?? undefined,
    paymentErrorReason: payRow?.failure_reason ?? undefined,
    certificate: certRow
      ? {
          id: certRow.certificate_id,
          recipientName: certRow.recipient_name,
          domainSlug: certRow.domain_slug as FieldSlug,
          domainName: certRow.domain_name,
          durationDays: certRow.duration_days as PlanDays,
          tierName: certRow.tier_name,
          startDate: certRow.start_date,
          endDate: certRow.end_date,
          issueDate: certRow.issue_date,
          verificationUrl: `${baseUrl}/verify/${encodeURIComponent(certRow.certificate_id)}`,
          isSampleData: true,
        }
      : undefined,
  };

  return {
    todayIst,
    profile,
    enrollment,
    derived: deriveEnrollmentState(enrollment, todayIst),
  };
}
