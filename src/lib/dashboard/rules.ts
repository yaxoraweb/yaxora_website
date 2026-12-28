import { addDaysToIsoDate, formatDisplayDate } from "@/lib/dates";
import type { PlanDays } from "@/content/programProjects";
import { formatInr } from "@/content/plans";
import type {
  DashboardPrimaryState,
  DerivedEnrollmentState,
  DerivedProjectState,
  EnrollmentData,
  NextAction,
  PaymentStatus,
  ThemeCode,
  TimelineMetrics,
} from "@/lib/dashboard/types";

export const GRACE_PERIOD_DAYS = 3;

/**
 * Exact plan-to-theme ordering in sequence from Beginner tier upward.
 */
export const PLAN_THEME_ORDER: Record<PlanDays, ThemeCode[]> = {
  15: ["T1", "T2"],
  30: ["T3", "T4"],
  45: ["T2", "T3", "T4"],
  60: ["T4", "T5", "T6"],
  90: ["T5", "T6", "T1", "T2"],
  180: ["T6", "T1", "T2", "T3", "T4", "T5"],
};

function parseIsoUtcMs(isoDate: string): number {
  const [y, m, d] = isoDate.split("-").map(Number);
  return Date.UTC(y, m - 1, d);
}

function diffDays(fromIso: string, toIso: string): number {
  const msPerDay = 86_400_000;
  return Math.round((parseIsoUtcMs(toIso) - parseIsoUtcMs(fromIso)) / msPerDay);
}

function clamp(n: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, n));
}

export function getFinalSubmissionDate(endDate: string): string {
  return addDaysToIsoDate(endDate, GRACE_PERIOD_DAYS);
}

function buildTimeline(
  startDate: string,
  endDate: string,
  todayIst: string
): TimelineMetrics {
  const finalSubmissionDate = getFinalSubmissionDate(endDate);
  const totalSpanDays = Math.max(1, diffDays(startDate, finalSubmissionDate));
  const totalDays = Math.max(1, diffDays(startDate, endDate) + 1);
  const daysFromStart = diffDays(startDate, todayIst);

  const isBeforeStart = todayIst < startDate;
  const isInGracePeriod = todayIst > endDate && todayIst <= finalSubmissionDate;
  const isAfterGrace = todayIst > finalSubmissionDate;

  const daysElapsed = isBeforeStart ? 0 : Math.min(totalDays, daysFromStart + 1);
  const daysRemainingToEnd = Math.max(0, diffDays(todayIst, endDate));
  const graceDaysRemaining = isAfterGrace
    ? 0
    : Math.max(0, diffDays(todayIst, finalSubmissionDate));

  const endMarkerPercent = clamp(
    (diffDays(startDate, endDate) / totalSpanDays) * 100,
    50,
    96
  );
  const todayMarkerPercent = clamp(
    (daysFromStart / totalSpanDays) * 100,
    0,
    100
  );

  return {
    startDate,
    todayIst,
    endDate,
    finalSubmissionDate,
    totalDays,
    daysElapsed,
    daysRemainingToEnd,
    graceDaysRemaining,
    isBeforeStart,
    isInGracePeriod,
    isAfterGrace,
    todayMarkerPercent,
    endMarkerPercent,
  };
}

/**
 * Single pure function that derives all dashboard states, project unlock
 * statuses, payment eligibility, certificate unlock status, deadlines and
 * next actions from enrollment data and the current IST date (YYYY-MM-DD).
 */
export function deriveEnrollmentState(
  enrollment: EnrollmentData | null,
  todayIst: string
): DerivedEnrollmentState {
  if (!enrollment) {
    return {
      primaryState: "no_internship",
      stateLabel: "No active internship",
      stateSummary:
        "Choose a field and duration to start building verified project work. Joining is free.",
      whereAmI: "Not enrolled",
      whatNext: "Pick a field and plan duration to register.",
      byWhen: "Start whenever you are ready",
      slotFree: true,
      allProjectsPassed: false,
      passedCount: 0,
      totalProjects: 0,
      inTimeSubmissionPending: false,
      paymentStatus: "locked",
      canOpenPayment: false,
      canDownloadCertificate: false,
      canSubmit: false,
      onboardingComplete: false,
      timeline: null,
      projects: [],
      activeProject: null,
      nextAction: {
        eyebrow: "GET STARTED",
        title: "Choose your first internship",
        description:
          "Pick from eight fields and six durations (15 to 180 days). There is no upfront fee—you pay for your certificate only after all projects pass.",
        deadlineLabel: "No deadline to register",
        ctaLabel: "Explore internships",
        ctaHref: "/internships",
      },
    };
  }

  const timeline = buildTimeline(
    enrollment.startDate,
    enrollment.endDate,
    todayIst
  );
  const totalProjects = enrollment.projects.length;
  const passedCount = enrollment.projects.filter(
    (p) => p.latestStatus === "passed"
  ).length;
  const allProjectsPassed = totalProjects > 0 && passedCount === totalProjects;

  // Check if any submission was made on or before finalSubmissionDate and is still under evaluation
  const inTimeSubmissionPending = enrollment.projects.some((p) => {
    const latest = p.submissions[p.submissions.length - 1];
    return (
      p.latestStatus === "under_evaluation" &&
      Boolean(latest && latest.submittedAtIst <= timeline.finalSubmissionDate)
    );
  });

  const canAcceptNewSubmissions =
    enrollment.confirmed &&
    !timeline.isBeforeStart &&
    !timeline.isAfterGrace &&
    !allProjectsPassed;

  // Derive per-project status sequentially
  let previousPassed = true;
  const derivedProjects: DerivedProjectState[] = enrollment.projects.map(
    (project, idx) => {
      const latestSubmission =
        project.submissions.length > 0
          ? project.submissions[project.submissions.length - 1]
          : null;
      const latestEvaluation =
        project.evaluations.length > 0
          ? project.evaluations[project.evaluations.length - 1]
          : null;

      if (project.latestStatus === "passed") {
        previousPassed = true;
        return {
          project,
          derivedStatus: "passed",
          unlockReason: "Passed all mandatory requirements.",
          canSubmit: false,
          latestSubmission,
          latestEvaluation,
        };
      }

      if (!enrollment.confirmed) {
        previousPassed = false;
        return {
          project,
          derivedStatus: "locked",
          unlockReason: "Unlocks once your enrollment is confirmed.",
          canSubmit: false,
          latestSubmission,
          latestEvaluation,
        };
      }

      if (timeline.isBeforeStart) {
        previousPassed = false;
        return {
          project,
          derivedStatus: "locked",
          unlockReason: `Unlocks on your start date (${formatDisplayDate(
            enrollment.startDate
          )}).`,
          canSubmit: false,
          latestSubmission,
          latestEvaluation,
        };
      }

      if (!previousPassed) {
        const prevProject = enrollment.projects[idx - 1];
        return {
          project,
          derivedStatus: "locked",
          unlockReason: `Pass Project ${prevProject.order} (${prevProject.code}) to unlock this module.`,
          canSubmit: false,
          latestSubmission,
          latestEvaluation,
        };
      }

      // First unpassed project reached
      previousPassed = false;

      if (project.latestStatus === "under_evaluation") {
        const submittedInTime = Boolean(
          latestSubmission &&
            latestSubmission.submittedAtIst <= timeline.finalSubmissionDate
        );
        return {
          project,
          derivedStatus: "under_evaluation",
          unlockReason: submittedInTime
            ? "Submitted on time. Evaluation is in progress."
            : "Evaluation is in progress.",
          canSubmit: false,
          latestSubmission,
          latestEvaluation,
        };
      }

      if (timeline.isAfterGrace) {
        return {
          project,
          derivedStatus: "closed",
          unlockReason: `Submission window closed on ${formatDisplayDate(
            timeline.finalSubmissionDate
          )} (23:59 IST).`,
          canSubmit: false,
          latestSubmission,
          latestEvaluation,
        };
      }

      if (project.latestStatus === "needs_changes") {
        return {
          project,
          derivedStatus: "needs_changes",
          unlockReason:
            "Review the requirement feedback and resubmit your GitHub repository.",
          canSubmit: canAcceptNewSubmissions,
          latestSubmission,
          latestEvaluation,
        };
      }

      return {
        project,
        derivedStatus: "open",
        unlockReason: "Ready to build and submit on GitHub.",
        canSubmit: canAcceptNewSubmissions,
        latestSubmission,
        latestEvaluation,
      };
    }
  );

  const activeProject =
    derivedProjects.find((p) => p.derivedStatus !== "passed") ?? null;

  // Payment rules: opens only when all projects pass. No payment deadline.
  const canOpenPayment = allProjectsPassed;
  const paymentStatus: PaymentStatus = canOpenPayment
    ? enrollment.paymentStatus
    : "locked";

  // Certificate rule: unlocks when paid AND end date has arrived.
  const canDownloadCertificate =
    allProjectsPassed &&
    enrollment.paymentStatus === "paid" &&
    todayIst >= enrollment.endDate;

  // Derive single authoritative primary state
  let primaryState: DashboardPrimaryState;
  if (!enrollment.confirmed) {
    primaryState = "awaiting_confirmation";
  } else if (allProjectsPassed) {
    if (enrollment.paymentStatus === "paid") {
      primaryState = canDownloadCertificate
        ? "certificate_ready"
        : "paid_waiting_end_date";
    } else if (enrollment.paymentStatus === "processing") {
      primaryState = "payment_processing";
    } else if (enrollment.paymentStatus === "failed") {
      primaryState = "payment_failed";
    } else {
      primaryState = "payment_due";
    }
  } else if (timeline.isBeforeStart) {
    primaryState = "start_date_upcoming";
  } else if (inTimeSubmissionPending) {
    // An in-time submission still counts even if evaluated after end + 3 days
    primaryState = "under_evaluation";
  } else if (timeline.isAfterGrace) {
    primaryState = "closed_incomplete";
  } else if (activeProject?.derivedStatus === "under_evaluation") {
    primaryState = "under_evaluation";
  } else if (activeProject?.derivedStatus === "needs_changes") {
    primaryState = "needs_changes";
  } else if (timeline.isInGracePeriod) {
    primaryState = "grace_period";
  } else {
    primaryState = "active";
  }

  // Slot rule: one active internship; slot frees when all projects pass or closed incomplete
  const slotFree =
    primaryState === "closed_incomplete" || allProjectsPassed;

  const finalSubLabel = `${formatDisplayDate(
    timeline.finalSubmissionDate
  )}, 23:59 IST`;
  const endDateLabel = formatDisplayDate(enrollment.endDate);
  const startDateLabel = formatDisplayDate(enrollment.startDate);
  const priceLabel = formatInr(enrollment.planPriceInr);
  const activeHref = activeProject
    ? `/dashboard/internship/${enrollment.id}/projects/${activeProject.project.id}`
    : "/dashboard/internship";

  const copyMap: Record<
    DashboardPrimaryState,
    {
      stateLabel: string;
      stateSummary: string;
      whereAmI: string;
      whatNext: string;
      byWhen: string;
      nextAction: NextAction;
    }
  > = {
    no_internship: {
      stateLabel: "No active internship",
      stateSummary: "Choose a field and start building.",
      whereAmI: "Not enrolled",
      whatNext: "Explore internships and register.",
      byWhen: "No deadline",
      nextAction: {
        eyebrow: "GET STARTED",
        title: "Choose your first internship",
        description: "Pick a field and duration to begin.",
        deadlineLabel: "No deadline",
        ctaLabel: "Explore internships",
        ctaHref: "/internships",
      },
    },
    awaiting_confirmation: {
      stateLabel: "Awaiting confirmation",
      stateSummary:
        "We received your registration and are confirming your enrollment slot.",
      whereAmI: "Onboarding · Step 1 of 4",
      whatNext: "Wait for confirmation email with your offer letter.",
      byWhen: `Scheduled start: ${startDateLabel}`,
      nextAction: {
        eyebrow: "ONBOARDING",
        title: "Enrollment confirmation in progress",
        description: `Your ${enrollment.planDays}-day ${enrollment.domainName} registration (${enrollment.referenceCode}) is being confirmed. Your certificate fee remains ${priceLabel}, payable only after all ${totalProjects} projects pass.`,
        deadlineLabel: `Target start: ${startDateLabel}`,
        ctaLabel: "View internship journey",
        ctaHref: "/dashboard/internship",
      },
    },
    start_date_upcoming: {
      stateLabel: "Start date upcoming",
      stateSummary:
        "Your offer letter and starter repository are ready. Project 1 unlocks on your start date.",
      whereAmI: "Onboarding · Ready to start",
      whatNext: "Review your offer letter and set up the starter repository.",
      byWhen: `Starts ${startDateLabel}`,
      nextAction: {
        eyebrow: "STARTS SOON",
        title: `Prepare for ${enrollment.domainName}`,
        description: `Your first project unlocks on ${startDateLabel}. Read the setup guide and clone your starter repository now so you can begin straight away. Certificate fee: ${priceLabel} after passing.`,
        deadlineLabel: `Unlocks ${startDateLabel}`,
        ctaLabel: "Open build sheet",
        ctaHref: "/dashboard/internship",
      },
    },
    active: {
      stateLabel: "Active",
      stateSummary: `Project ${activeProject?.project.order ?? 1} of ${totalProjects} is open for build and submission.`,
      whereAmI: `Projects · ${passedCount} of ${totalProjects} passed`,
      whatNext: activeProject
        ? `Build and submit ${activeProject.project.title} (${activeProject.project.code}).`
        : "Continue your active project.",
      byWhen: `Final submission: ${finalSubLabel}`,
      nextAction: {
        eyebrow: `PROJECT 0${activeProject?.project.order ?? 1} · OPEN`,
        title: activeProject?.project.title ?? "Continue active project",
        description: activeProject
          ? `${activeProject.project.tierName} tier (${activeProject.project.code}). Build independently against the listed requirements and submit your public GitHub repository.`
          : "Open your active project brief to continue.",
        deadlineLabel: `Final submission window closes ${finalSubLabel}`,
        ctaLabel: "Open project brief",
        ctaHref: activeHref,
        secondaryLabel: "View full build sheet",
        secondaryHref: "/dashboard/internship",
      },
    },
    under_evaluation: {
      stateLabel: "Under evaluation",
      stateSummary:
        "Your repository is being evaluated against each project requirement.",
      whereAmI: `Projects · ${passedCount} of ${totalProjects} passed`,
      whatNext: "Wait for requirement-level feedback on your latest submission.",
      byWhen: timeline.isAfterGrace
        ? "Submitted in time — still counts"
        : `Final submission: ${finalSubLabel}`,
      nextAction: {
        eyebrow: "EVALUATION IN PROGRESS",
        title: `${activeProject?.project.title ?? "Submission"} is under review`,
        description: timeline.isAfterGrace
          ? "Your submission arrived before the deadline, so it still counts even though evaluation completes after the submission window."
          : "We check your committed source code, docs, and required artifacts against every requirement. You will see pass or changes-needed feedback here.",
        deadlineLabel: timeline.isAfterGrace
          ? "In-time submission protected"
          : `Window closes ${finalSubLabel}`,
        ctaLabel: "View submission status",
        ctaHref: `${activeHref}?tab=submission`,
      },
    },
    needs_changes: {
      stateLabel: "Needs changes",
      stateSummary:
        "One or more mandatory requirements need updates before this project can pass.",
      whereAmI: `Projects · ${passedCount} of ${totalProjects} passed`,
      whatNext: "Review the unmet requirements, push fixes, and resubmit.",
      byWhen: `Resubmit by ${finalSubLabel}`,
      nextAction: {
        eyebrow: "ACTION REQUIRED",
        title: `Update ${activeProject?.project.title ?? "your project"}`,
        description:
          "Read the specific feedback in the Evaluation tab, push your changes to GitHub, and submit again before the final submission date.",
        deadlineLabel: `Due ${finalSubLabel}`,
        ctaLabel: "Read feedback",
        ctaHref: `${activeHref}?tab=evaluation`,
        secondaryLabel: "Resubmit repo",
        secondaryHref: `${activeHref}?tab=submission`,
      },
    },
    grace_period: {
      stateLabel: "Grace period",
      stateSummary:
        "Your internship end date has passed. You have a 3-day grace window to submit remaining work.",
      whereAmI: `Grace period · ${timeline.graceDaysRemaining} day${timeline.graceDaysRemaining === 1 ? "" : "s"} left`,
      whatNext: activeProject
        ? `Submit ${activeProject.project.title} before the window closes.`
        : "Submit your remaining project before the window closes.",
      byWhen: `Closes ${finalSubLabel}`,
      nextAction: {
        eyebrow: "FINAL 3-DAY WINDOW",
        title: `Submit ${activeProject?.project.title ?? "remaining work"} now`,
        description:
          "Submissions received on or before the end of the grace period (23:59 IST) still count, even if evaluation finishes afterward.",
        deadlineLabel: `Hard close: ${finalSubLabel}`,
        ctaLabel: "Submit repository",
        ctaHref: `${activeHref}?tab=submission`,
      },
    },
    closed_incomplete: {
      stateLabel: "Closed incomplete",
      stateSummary:
        "The grace period ended before all projects passed. Your internship slot is now free.",
      whereAmI: `Closed · ${passedCount} of ${totalProjects} passed`,
      whatNext: "Register again in any field whenever you are ready.",
      byWhen: `Closed ${finalSubLabel}`,
      nextAction: {
        eyebrow: "INTERNSHIP CLOSED",
        title: "Register again when you are ready",
        description: `The final submission window for ${enrollment.domainName} closed on ${finalSubLabel}. Your active slot is free, and no certificate fee was charged.`,
        deadlineLabel: "No payment owed",
        ctaLabel: "Explore internships",
        ctaHref: "/internships",
      },
    },
    payment_due: {
      stateLabel: "Payment due",
      stateSummary:
        "All projects passed. Your internship slot is now free, and certificate payment is open with no deadline.",
      whereAmI: "Payment · Step 3 of 4",
      whatNext: `Pay ${priceLabel} to unlock your verified certificate.`,
      byWhen: "No payment deadline",
      nextAction: {
        eyebrow: "ALL PROJECTS PASSED",
        title: `Unlock your certificate (${priceLabel})`,
        description: `You passed all ${totalProjects} projects in ${enrollment.domainName}. Your active slot is free. Pay ${priceLabel} whenever you are ready—there is no deadline.`,
        deadlineLabel: "No deadline to pay",
        ctaLabel: `Pay ${priceLabel}`,
        ctaHref: `/dashboard/certificates/${enrollment.id}`,
      },
    },
    payment_processing: {
      stateLabel: "Payment processing",
      stateSummary:
        "Your certificate payment is being confirmed by the payment provider.",
      whereAmI: "Payment · Confirming",
      whatNext: "Wait a moment for confirmation to finish.",
      byWhen: "No action needed",
      nextAction: {
        eyebrow: "CONFIRMING PAYMENT",
        title: `Verifying ${priceLabel} payment`,
        description:
          "We are confirming your transaction. Do not pay again while this status is active.",
        deadlineLabel: "Usually completes in minutes",
        ctaLabel: "View payment status",
        ctaHref: `/dashboard/certificates/${enrollment.id}`,
      },
    },
    payment_failed: {
      stateLabel: "Payment failed",
      stateSummary:
        "The last payment attempt did not complete. Your passed projects are safe.",
      whereAmI: "Payment · Retry needed",
      whatNext: `Retry the ${priceLabel} certificate payment when ready.`,
      byWhen: "No payment deadline",
      nextAction: {
        eyebrow: "PAYMENT NOT COMPLETED",
        title: "Retry certificate payment",
        description:
          enrollment.paymentErrorReason ??
          "Your bank or UPI provider declined the attempt. No fee was collected, and your passed work remains saved.",
        deadlineLabel: "No deadline to retry",
        ctaLabel: `Retry ${priceLabel} payment`,
        ctaHref: `/dashboard/certificates/${enrollment.id}`,
      },
    },
    paid_waiting_end_date: {
      stateLabel: "Paid · waiting for end date",
      stateSummary:
        "Payment is confirmed. Your certificate unlocks automatically on your internship end date.",
      whereAmI: "Certificate · Scheduled",
      whatNext: "Check back on your end date to download and verify.",
      byWhen: `Unlocks ${endDateLabel}`,
      nextAction: {
        eyebrow: "PAYMENT CONFIRMED",
        title: `Certificate unlocks ${endDateLabel}`,
        description: `All ${totalProjects} projects passed and your ${priceLabel} payment is complete. Per program rules, certificates are issued once the end date arrives.`,
        deadlineLabel: `Releases ${endDateLabel}`,
        ctaLabel: "View certificate schedule",
        ctaHref: `/dashboard/certificates/${enrollment.id}`,
      },
    },
    certificate_ready: {
      stateLabel: "Certificate ready",
      stateSummary:
        "Your verified certificate is issued and ready to download or share.",
      whereAmI: "Certificate · Complete",
      whatNext: "Download your certificate or share an optional LinkedIn update.",
      byWhen: `Issued ${endDateLabel}`,
      nextAction: {
        eyebrow: "CERTIFICATE READY",
        title: "Download your verified certificate",
        description: `Your ${enrollment.planDays}-day ${enrollment.domainName} certificate (${enrollment.certificate?.id ?? "issued"}) is publicly verifiable.`,
        deadlineLabel: `Available since ${endDateLabel}`,
        ctaLabel: "Open certificate",
        ctaHref: `/dashboard/certificates/${enrollment.id}`,
      },
    },
  };

  const copy = copyMap[primaryState];

  return {
    primaryState,
    stateLabel: copy.stateLabel,
    stateSummary: copy.stateSummary,
    whereAmI: copy.whereAmI,
    whatNext: copy.whatNext,
    byWhen: copy.byWhen,
    slotFree,
    allProjectsPassed,
    passedCount,
    totalProjects,
    inTimeSubmissionPending,
    paymentStatus,
    canOpenPayment,
    canDownloadCertificate,
    canSubmit: canAcceptNewSubmissions,
    onboardingComplete: enrollment.confirmed,
    timeline,
    projects: derivedProjects,
    activeProject,
    nextAction: copy.nextAction,
  };
}
