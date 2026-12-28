import { INTERNSHIP_FIELDS } from "@/content/internshipFields";
import { INTERNSHIP_PLANS } from "@/content/plans";
import { INTERNSHIP_TIERS } from "@/content/tiers";
import type { FieldSlug, PlanDays } from "@/content/programProjects";
import { addDaysToIsoDate, computeEndDate } from "@/lib/dates";
import { PLAN_THEME_ORDER } from "@/lib/dashboard/rules";
import type {
  DashboardPreviewMode,
  DashboardPrimaryState,
  EnrollmentData,
  ProjectBriefData,
  StudentProfile,
  ThemeCode,
} from "@/lib/dashboard/types";

export const DEFAULT_TODAY_IST = "2026-12-27";

export const MOCK_STUDENT_PROFILE: StudentProfile = {
  fullName: "Ananya Rao",
  certificateName: "Ananya Rao",
  email: "ananya.rao@example.edu",
  phone: "+91 98765 43210",
  college: "BMS College of Engineering, Bengaluru",
  graduationYear: "2027",
  githubUsername: "ananyarao-dev",
};

/**
 * Cumulative stack definitions strictly derived from Project Details 15.md
 * and Project Details 30.md for Full Stack Development (core + incremental concepts).
 */
const FSD_CUMULATIVE_STACK_BY_TIER: Record<number, string[]> = {
  1: ["React", "Node.js + Express", "SQLite", "REST API"],
  2: [
    "React",
    "Node.js + Express",
    "SQLite",
    "REST API",
    "Password hashing",
    "Token-based authentication",
  ],
  3: [
    "React",
    "Node.js + Express",
    "SQLite",
    "REST API",
    "Password hashing",
    "Token-based authentication",
    "Structured API error handling",
  ],
  4: [
    "React",
    "Node.js + Express",
    "SQLite",
    "REST API",
    "Password hashing",
    "Token-based authentication",
    "Ownership authorization",
  ],
  5: [
    "React",
    "Node.js + Express",
    "SQLite",
    "REST API",
    "Password hashing",
    "Token-based authentication",
    "Ownership authorization",
    "Multi-module architecture",
  ],
  6: [
    "React",
    "Node.js + Express",
    "SQLite",
    "REST API",
    "Password hashing",
    "Token-based authentication",
    "Ownership authorization",
    "Multi-module architecture",
    "End-to-end integration",
  ],
};

interface ThemeTemplate {
  codeSuffix: string;
  title: string;
  overview: string;
  coreStack: string[];
  alternatives: string[];
  requirements: { id: string; text: string; evidence: string }[];
}

/**
 * Theme templates sourced directly from Project Details 15.md & 30.md where
 * available. For T5/T6 (not yet supplied in repo docs), briefs are clearly
 * structured with the real domain/tier framework from src/content/tiers.ts.
 */
const FSD_THEME_TEMPLATES: Record<ThemeCode, ThemeTemplate> = {
  T1: {
    codeSuffix: "T1",
    title: "Inventory Management System",
    overview:
      "Small businesses often struggle to track their product stock and maintain accurate inventory records. Build a full-stack Inventory Management System that allows users to add, view, update and delete product records through a web interface connected to a REST API and database.",
    coreStack: ["React", "Node.js + Express", "SQLite", "REST API"],
    alternatives: [
      "Frontend: Vue, Angular",
      "Backend: Python + FastAPI, Python + Django",
      "Database: PostgreSQL, MySQL",
    ],
    requirements: [
      {
        id: "R1",
        text: "The application provides a product management interface displaying product records with options to add, view, edit and delete individual products.",
        evidence: "Frontend components, page implementations and UI event handlers",
      },
      {
        id: "R2",
        text: "The application stores one entity named Product with id, name, sku, category, quantity, unit_price and created_at, with id as unique identifier.",
        evidence: "Database schema, initialization scripts and entity definitions",
      },
      {
        id: "R3",
        text: "The REST API implements GET /api/products (200), GET /api/products/:id (200/404), POST /api/products (201), PUT /api/products/:id (200/404) and DELETE /api/products/:id (200/404).",
        evidence: "API route definitions, HTTP method handlers and response declarations",
      },
      {
        id: "R4",
        text: "The API validates product creation and updates: non-empty name/sku/category, non-negative integer quantity, non-negative unit_price. Invalid input returns 400 with an error message.",
        evidence: "Validation functions, request handlers and API response definitions",
      },
    ],
  },
  T2: {
    codeSuffix: "T2",
    title: "Invoice and Expense Management System",
    overview:
      "Build a full-stack Invoice and Expense Management System that allows registered users to create accounts, securely log in, manage their own invoices and record expenses, with all records stored separately for each user.",
    coreStack: [
      "React",
      "Node.js + Express",
      "SQLite",
      "REST API",
      "Password hashing",
      "Token-based authentication",
    ],
    alternatives: [
      "Frontend: Vue, Angular",
      "Backend: Python + FastAPI, Python + Django",
      "Database: PostgreSQL, MySQL",
    ],
    requirements: [
      {
        id: "R1",
        text: "Registration and login interfaces with email and password fields, displaying errors for invalid credentials and duplicate emails.",
        evidence: "Frontend components, form handlers and auth UI states",
      },
      {
        id: "R2",
        text: "Passwords stored as secure hashes with token or session auth and middleware protecting user-specific routes.",
        evidence: "Password hashing, auth handlers and middleware",
      },
      {
        id: "R3",
        text: "REST API implements POST /api/auth/register (201), POST /api/auth/login (200) and POST /api/auth/logout (200).",
        evidence: "API route definitions and request validation",
      },
      {
        id: "R4",
        text: "Authenticated interfaces to create, view, update and delete invoices and expenses owned by the logged-in user.",
        evidence: "Frontend components and authenticated API calls",
      },
      {
        id: "R5",
        text: "Database stores Users, Invoices and Expenses with user_id ownership keys and documented schema.",
        evidence: "Database schemas and persistence operations",
      },
    ],
  },
  T3: {
    codeSuffix: "T3",
    title: "Learning Management Course Manager",
    overview:
      "Build a Learning Management application that provides a course management interface, REST API and database persistence for creating, viewing, updating and deleting course records.",
    coreStack: ["React", "Node.js + Express", "SQLite", "REST API"],
    alternatives: [
      "Frontend: Vue, Angular",
      "Backend: Python + FastAPI, Python + Django",
      "Database: PostgreSQL, MySQL",
    ],
    requirements: [
      {
        id: "R1",
        text: "Display a course list containing each course's ID, title, instructor, duration in hours and difficulty level.",
        evidence: "Frontend course-list rendering components",
      },
      {
        id: "R2",
        text: "Provide course creation, editing and deletion controls for title, description, instructor, duration in hours and level.",
        evidence: "Frontend forms and action handlers",
      },
      {
        id: "R3",
        text: "REST API defines GET/POST/PUT/DELETE /api/courses endpoints with documented status codes.",
        evidence: "API route definitions and response handling",
      },
      {
        id: "R4",
        text: "Database stores Course entity with id, title, description, instructor, duration_hours and level.",
        evidence: "Database schema and CRUD operations",
      },
    ],
  },
  T4: {
    codeSuffix: "T4",
    title: "Event Ticketing User Portal",
    overview:
      "Build an Event Ticketing application with account registration, login and a personal ticket dashboard where each authenticated user can create and view their own event ticket records.",
    coreStack: [
      "React",
      "Node.js + Express",
      "SQLite",
      "REST API",
      "Password hashing",
      "Token-based authentication",
    ],
    alternatives: [
      "Frontend: Vue, Angular",
      "Backend: Python + FastAPI, Python + Django",
      "Database: PostgreSQL, MySQL",
    ],
    requirements: [
      {
        id: "R1",
        text: "Registration and login interfaces with email and password fields and visible error messages.",
        evidence: "Frontend auth components and form handlers",
      },
      {
        id: "R2",
        text: "Salted adaptive password hashing and token/session auth protecting personal ticket records.",
        evidence: "Password verification and auth middleware",
      },
      {
        id: "R3",
        text: "Personal ticket dashboard displaying ticket ID, event name, venue, event date, ticket type and quantity.",
        evidence: "Dashboard components and ticket handlers",
      },
      {
        id: "R4",
        text: "REST API defines POST /api/auth/register, POST /api/auth/login and GET /api/tickets.",
        evidence: "API route definitions and validation",
      },
      {
        id: "R5",
        text: "Database associates every ticket record with its owning user and enforces ownership on API access.",
        evidence: "Schema ownership fields and authorization logic",
      },
    ],
  },
  T5: {
    codeSuffix: "T5",
    title: "Multi-Workspace Operations Portal",
    overview:
      "Brief placeholder for Theme T5 (pending full specification in Project Details). Combines prior full-stack concepts with multi-workspace ownership and clean service boundaries.",
    coreStack: [
      "React",
      "Node.js + Express",
      "SQLite",
      "REST API",
      "Token-based authentication",
    ],
    alternatives: [
      "Frontend: Vue, Angular",
      "Backend: Python + FastAPI, Python + Django",
      "Database: PostgreSQL, MySQL",
    ],
    requirements: [
      {
        id: "R1",
        text: "Separate workspace-scoped records so users only read and mutate data belonging to their workspace.",
        evidence: "Database schema and authorization middleware",
      },
      {
        id: "R2",
        text: "Consistent validation and error responses across all resource endpoints.",
        evidence: "Request validation and API route handlers",
      },
      {
        id: "R3",
        text: "Document architecture, setup commands and API contract in README.md.",
        evidence: "README.md and .env.example",
      },
    ],
  },
  T6: {
    codeSuffix: "T6",
    title: "Full-Stack Capstone Application",
    overview:
      "Brief placeholder for Theme T6 (pending full specification in Project Details). Brings together data modelling, authentication, authorization and a polished interface in one integrated build.",
    coreStack: [
      "React",
      "Node.js + Express",
      "SQLite",
      "REST API",
      "Password hashing",
      "Token-based authentication",
    ],
    alternatives: [
      "Frontend: Vue, Angular",
      "Backend: Python + FastAPI, Python + Django",
      "Database: PostgreSQL, MySQL",
    ],
    requirements: [
      {
        id: "R1",
        text: "Complete end-to-end authenticated workflow backed by persistent relational entities.",
        evidence: "Frontend screens, API handlers and schema",
      },
      {
        id: "R2",
        text: "Explicit authorization checks, input validation and clear UI error states.",
        evidence: "Auth middleware, validators and UI state handling",
      },
      {
        id: "R3",
        text: "Repository includes README.md, database setup artifacts and .env.example without secrets.",
        evidence: "README.md, migrations and .env.example",
      },
    ],
  },
};

const DELIVERABLES = [
  "Public GitHub repository containing complete implementation and required committed reports or outputs.",
  "README.md with selected technology stack, project overview, implemented features, prerequisites and local setup instructions.",
  "Database setup artifacts and instructions, where applicable.",
  ".env.example without secrets, where environment variables are required.",
];

export function buildProjectsForPlan(planDays: PlanDays): ProjectBriefData[] {
  const themeOrder = PLAN_THEME_ORDER[planDays];
  return themeOrder.map((themeCode, idx) => {
    const tier = INTERNSHIP_TIERS[idx];
    const tpl = FSD_THEME_TEMPLATES[themeCode];
    const num = String(idx + 1).padStart(2, "0");
    const code = `FSD-${num}-${tpl.codeSuffix}`;
    return {
      id: `proj-${planDays}-${num}-${themeCode.toLowerCase()}`,
      order: idx + 1,
      themeCode,
      tierOrder: tier.order,
      tierName: tier.name,
      code,
      title: tpl.title,
      overview: tpl.overview,
      starterRepoUrl: `https://github.com/yaxora-starter/${code.toLowerCase()}`,
      coreStack: tpl.coreStack,
      cumulativeStack: FSD_CUMULATIVE_STACK_BY_TIER[tier.order] ?? tpl.coreStack,
      alternatives: tpl.alternatives,
      requirements: tpl.requirements,
      deliverables: DELIVERABLES,
      submissions: [],
      evaluations: [],
      latestStatus: "not_submitted",
    };
  });
}

function markProjectPassed(project: ProjectBriefData, dateIso: string): void {
  project.latestStatus = "passed";
  project.submissions = [
    {
      id: `sub-${project.id}-1`,
      attempt: 1,
      repoUrl: `https://github.com/ananyarao-dev/${project.code.toLowerCase()}`,
      notes: "All mandatory requirements implemented with setup instructions in README.md.",
      submittedAtIst: dateIso,
      submittedTimeLabel: "18:40 IST",
      inTime: true,
    },
  ];
  project.evaluations = [
    {
      attempt: 1,
      evaluatedAtIst: addDaysToIsoDate(dateIso, 1),
      verdict: "passed",
      summary: "All mandatory requirements are met with clean repository structure and clear setup documentation.",
      requirements: project.requirements.map((req) => ({
        id: req.id,
        label: req.text,
        evidenceHint: req.evidence,
        met: true,
        feedback: "Verified in submitted source files and README documentation.",
      })),
    },
  ];
}

export function buildEnrollmentForScenario(
  scenario: DashboardPrimaryState,
  planDays: PlanDays = 60,
  domainSlug: FieldSlug = "full-stack-development",
  todayIst: string = DEFAULT_TODAY_IST
): EnrollmentData | null {
  if (scenario === "no_internship") return null;

  const field =
    INTERNSHIP_FIELDS.find((f) => f.slug === domainSlug) ?? INTERNSHIP_FIELDS[0];
  const plan =
    INTERNSHIP_PLANS.find((p) => p.days === planDays) ?? INTERNSHIP_PLANS[3];

  const projects = buildProjectsForPlan(planDays);

  let startDate = addDaysToIsoDate(todayIst, -Math.max(4, Math.floor(planDays / 3)));
  let endDate = computeEndDate(startDate, planDays);
  let confirmed = true;
  let paymentStatus: EnrollmentData["paymentStatus"] = "due";
  let paymentErrorReason: string | undefined;
  let certificate: EnrollmentData["certificate"];

  switch (scenario) {
    case "awaiting_confirmation":
      confirmed = false;
      startDate = addDaysToIsoDate(todayIst, 3);
      endDate = computeEndDate(startDate, planDays);
      break;

    case "start_date_upcoming":
      startDate = addDaysToIsoDate(todayIst, 4);
      endDate = computeEndDate(startDate, planDays);
      break;

    case "active": {
      startDate = addDaysToIsoDate(todayIst, -Math.floor(planDays / 2));
      endDate = computeEndDate(startDate, planDays);
      // Mark half the projects (rounded down, min 1) passed so Passed -> Open -> Locked are all visible
      const passCount = Math.max(1, Math.floor(projects.length / 2));
      for (let i = 0; i < passCount && i < projects.length - 1; i++) {
        markProjectPassed(projects[i], addDaysToIsoDate(startDate, 4 + i * 8));
      }
      break;
    }

    case "under_evaluation": {
      if (projects.length >= 2) {
        markProjectPassed(projects[0], addDaysToIsoDate(startDate, 3));
      }
      const target = projects[projects.length >= 2 ? 1 : 0];
      target.latestStatus = "under_evaluation";
      target.submissions = [
        {
          id: `sub-${target.id}-1`,
          attempt: 1,
          repoUrl: `https://github.com/ananyarao-dev/${target.code.toLowerCase()}`,
          notes: "Implemented all API endpoints and included .env.example and schema setup.",
          submittedAtIst: todayIst,
          submittedTimeLabel: "11:15 IST",
          inTime: true,
        },
      ];
      break;
    }

    case "needs_changes": {
      if (projects.length >= 2) {
        markProjectPassed(projects[0], addDaysToIsoDate(startDate, 3));
      }
      const target = projects[projects.length >= 2 ? 1 : 0];
      target.latestStatus = "needs_changes";
      target.submissions = [
        {
          id: `sub-${target.id}-1`,
          attempt: 1,
          repoUrl: `https://github.com/ananyarao-dev/${target.code.toLowerCase()}`,
          notes: "Initial submission for review.",
          submittedAtIst: addDaysToIsoDate(todayIst, -2),
          submittedTimeLabel: "16:05 IST",
          inTime: true,
        },
      ];
      target.evaluations = [
        {
          attempt: 1,
          evaluatedAtIst: addDaysToIsoDate(todayIst, -1),
          verdict: "needs_changes",
          summary:
            "Good progress on the core interface and schema. Update the two flagged items below and resubmit.",
          requirements: target.requirements.map((req, i) => ({
            id: req.id,
            label: req.text,
            evidenceHint: req.evidence,
            met: i < target.requirements.length - 1,
            feedback:
              i < target.requirements.length - 1
                ? "Met — clear implementation found in repository."
                : "Needs update — validation error message and 400 status handling are missing for invalid inputs.",
          })),
        },
      ];
      break;
    }

    case "grace_period":
      endDate = addDaysToIsoDate(todayIst, -1); // Day 1 of 3-day grace period
      startDate = addDaysToIsoDate(endDate, -(planDays - 1));
      if (projects.length >= 2) {
        markProjectPassed(projects[0], addDaysToIsoDate(startDate, 4));
      }
      break;

    case "closed_incomplete":
      endDate = addDaysToIsoDate(todayIst, -6); // Past end + 3 days
      startDate = addDaysToIsoDate(endDate, -(planDays - 1));
      if (projects.length >= 2) {
        markProjectPassed(projects[0], addDaysToIsoDate(startDate, 4));
      }
      break;

    case "payment_due":
      projects.forEach((p, idx) =>
        markProjectPassed(p, addDaysToIsoDate(startDate, 2 + idx * 2))
      );
      paymentStatus = "due";
      break;

    case "payment_processing":
      projects.forEach((p, idx) =>
        markProjectPassed(p, addDaysToIsoDate(startDate, 2 + idx * 2))
      );
      paymentStatus = "processing";
      break;

    case "payment_failed":
      projects.forEach((p, idx) =>
        markProjectPassed(p, addDaysToIsoDate(startDate, 2 + idx * 2))
      );
      paymentStatus = "failed";
      paymentErrorReason =
        "UPI authorization timed out. No amount was deducted from your account.";
      break;

    case "paid_waiting_end_date":
      endDate = addDaysToIsoDate(todayIst, 5);
      startDate = addDaysToIsoDate(endDate, -(planDays - 1));
      projects.forEach((p, idx) =>
        markProjectPassed(p, addDaysToIsoDate(startDate, 2 + idx * 2))
      );
      paymentStatus = "paid";
      break;

    case "certificate_ready":
      endDate = addDaysToIsoDate(todayIst, -2);
      startDate = addDaysToIsoDate(endDate, -(planDays - 1));
      projects.forEach((p, idx) =>
        markProjectPassed(p, addDaysToIsoDate(startDate, 2 + idx * 2))
      );
      paymentStatus = "paid";
      certificate = {
        id: "YX-26-7K4M-9QXD",
        recipientName: MOCK_STUDENT_PROFILE.certificateName,
        domainSlug: field.slug as FieldSlug,
        domainName: field.name,
        durationDays: planDays,
        tierName: plan.tier,
        startDate,
        endDate,
        issueDate: endDate,
        verificationUrl: "/verify/YX-26-7K4M-9QXD",
        isSampleData: true,
      };
      break;
  }

  return {
    id: `enr-${planDays}-fsd`,
    referenceCode: `YX-ENR-${planDays}D-2026`,
    domainSlug: field.slug as FieldSlug,
    domainName: field.name,
    planId: plan.id,
    planDays,
    planTierName: plan.tier,
    planPriceInr: plan.priceInr,
    confirmed,
    startDate,
    endDate,
    offerLetterRef: `YX-OL-2026-${planDays}D`,
    starterRepoUrl: `https://github.com/yaxora-starter/${field.slug}-${planDays}d`,
    projects,
    paymentStatus,
    paymentReference: paymentStatus === "paid" ? "PAY-MOCK-849201" : undefined,
    paymentAttemptedAt:
      paymentStatus === "processing" || paymentStatus === "failed"
        ? todayIst
        : undefined,
    paymentErrorReason,
    certificate,
  };
}

export const PREVIEW_MODE_OPTIONS: {
  key: DashboardPreviewMode;
  label: string;
}[] = [
  { key: "active", label: "Active" },
  { key: "no_internship", label: "No internship" },
  { key: "awaiting_confirmation", label: "Awaiting confirmation" },
  { key: "start_date_upcoming", label: "Start date upcoming" },
  { key: "under_evaluation", label: "Under evaluation" },
  { key: "needs_changes", label: "Needs changes" },
  { key: "grace_period", label: "Grace period" },
  { key: "closed_incomplete", label: "Closed incomplete" },
  { key: "payment_due", label: "Payment due" },
  { key: "payment_processing", label: "Payment processing" },
  { key: "payment_failed", label: "Payment failed" },
  { key: "paid_waiting_end_date", label: "Paid, waiting end date" },
  { key: "certificate_ready", label: "Certificate ready" },
  { key: "loading", label: "Loading" },
  { key: "error", label: "Error" },
];

export const PAST_MOCK_CERTIFICATES = [
  {
    id: "YX-26-7K4M-9QXD",
    enrollmentId: "enr-60-past",
    recipientName: "Ananya Rao",
    domainName: "Web Development",
    durationDays: 30 as PlanDays,
    tierName: "Intermediate",
    startDate: "2026-08-01",
    endDate: "2026-08-30",
    issueDate: "2026-08-30",
    status: "issued" as const,
    isSampleData: true as const,
  },
];
