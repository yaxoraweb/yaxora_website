import { NextResponse } from "next/server";
import { z } from "zod";
import { verifyAndPinGitHubCommit } from "@/lib/github/pin-commit";
import { createAdminSupabaseClient } from "@/lib/supabase/admin";
import { createServerSupabaseClient } from "@/lib/supabase/server";

const submissionSchema = z.object({
  enrollmentProjectId: z.string().uuid("Invalid project identifier."),
  repoUrl: z.string().trim().url("Please enter a valid GitHub repository URL."),
  notes: z.string().trim().max(2000).optional(),
  idempotencyKey: z.string().trim().min(8).max(120).optional(),
});

function mapSubmissionError(code: string | undefined, message: string): { status: number; error: string } {
  const clean = message.replace(/^[A-Z_]+:\s*/, "");

  if (message.startsWith("FORBIDDEN:")) {
    return { status: 403, error: clean };
  }
  if (message.startsWith("PROJECT_NOT_FOUND:")) {
    return { status: 404, error: clean };
  }
  if (
    message.startsWith("COOLDOWN_ACTIVE:") ||
    message.startsWith("DAILY_LIMIT_REACHED:") ||
    message.startsWith("EVALUATION_IN_PROGRESS:") ||
    message.startsWith("ALREADY_PASSED:")
  ) {
    return { status: 429, error: clean };
  }
  if (
    message.startsWith("NOT_STARTED:") ||
    message.startsWith("PROJECT_LOCKED:") ||
    message.startsWith("GRACE_PERIOD_ENDED:") ||
    message.startsWith("ENROLLMENT_CLOSED:") ||
    message.startsWith("INVALID_REPO_URL:") ||
    message.startsWith("INVALID_COMMIT_SHA:")
  ) {
    return { status: 400, error: clean };
  }
  if (code === "23505") {
    return { status: 409, error: "A duplicate submission was detected. Please refresh." };
  }
  return { status: 500, error: "Unable to record your submission right now." };
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON payload." }, { status: 400 });
  }

  const parsed = submissionSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        error: parsed.error.issues[0]?.message || "Please check your submission details.",
      },
      { status: 400 }
    );
  }

  try {
    // 1. Authenticate caller via cookie session
    const supabase = await createServerSupabaseClient();
    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser();

    if (authError || !user) {
      return NextResponse.json(
        { ok: false, error: "Please sign in to submit a project." },
        { status: 401 }
      );
    }

    // 2. Quick RLS ownership check BEFORE hitting GitHub API
    const { data: epOwned, error: epErr } = await supabase
      .from("enrollment_projects")
      .select("id")
      .eq("id", parsed.data.enrollmentProjectId)
      .maybeSingle();

    if (epErr || !epOwned) {
      return NextResponse.json(
        { ok: false, error: "Project not found or you do not have access to it." },
        { status: 404 }
      );
    }

    // 3. Call GitHub API BEFORE the database transaction to verify public repo & pin commit SHA
    const pinned = await verifyAndPinGitHubCommit(parsed.data.repoUrl);
    if (!pinned.ok) {
      return NextResponse.json(
        { ok: false, error: pinned.error },
        { status: pinned.status }
      );
    }

    // 4. Execute atomic DB transaction (idempotency, cooldown, 5/day limit, grace window, lock checks)
    const admin = createAdminSupabaseClient();
    const { data, error } = await admin.rpc("submit_project_atomic", {
      p_user_id: user.id,
      p_enrollment_project_id: parsed.data.enrollmentProjectId,
      p_repo_url: pinned.canonicalRepoUrl,
      p_commit_sha: pinned.commitSha,
      p_branch_name: pinned.branchName,
      p_notes: parsed.data.notes || null,
      p_idempotency_key: parsed.data.idempotencyKey || null,
    });

    if (error || !data) {
      const mapped = mapSubmissionError(error?.code, error?.message ?? "");
      return NextResponse.json({ ok: false, error: mapped.error }, { status: mapped.status });
    }

    const res = data as {
      idempotent_replay?: boolean;
      submission_id?: string;
      evaluation_id?: string;
      attempt_number?: number;
      repo_url?: string;
      commit_sha?: string;
      branch_name?: string;
      status?: string;
      in_time?: boolean;
      submitted_at?: string;
      submitted_at_ist?: string;
    };

    return NextResponse.json(
      {
        ok: true,
        idempotentReplay: Boolean(res.idempotent_replay),
        submissionId: res.submission_id,
        evaluationId: res.evaluation_id,
        attempt: res.attempt_number,
        repoUrl: res.repo_url,
        commitSha: res.commit_sha,
        branchName: res.branch_name,
        status: res.status,
        inTime: Boolean(res.in_time),
        submittedAt: res.submitted_at,
        submittedAtIst: res.submitted_at_ist,
      },
      { status: res.idempotent_replay ? 200 : 201 }
    );
  } catch {
    return NextResponse.json(
      { ok: false, error: "Submission service is unavailable right now." },
      { status: 503 }
    );
  }
}
