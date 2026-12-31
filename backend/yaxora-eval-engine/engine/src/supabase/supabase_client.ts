import { EvaluationResult } from "../types/evaluation.js";

export interface SupabaseTableConfig {
  url: string;
  serviceRoleKey: string;
  table: string;
  pendingStatus: string;
  columns: {
    id: string;
    projectId: string;
    repoUrl: string;
    status: string;
    commitSha: string;
    completionPercent: string;
    qualityScore: string;
    feedback: string;
    evaluatedAt: string;
  };
}

export function loadSupabaseConfigFromEnv(env = process.env): SupabaseTableConfig | null {
  const url = env.SUPABASE_URL?.trim().replace(/\/+$/, "");
  const serviceRoleKey = env.SUPABASE_SERVICE_ROLE_KEY?.trim();
  if (!url || !serviceRoleKey) {
    return null;
  }

  return {
    url,
    serviceRoleKey,
    table: env.SUPABASE_TABLE?.trim() || "submissions",
    pendingStatus: env.PENDING_STATUS_VALUE?.trim() || "PENDING",
    columns: {
      id: env.COL_ID?.trim() || "id",
      projectId: env.COL_PROJECT_ID?.trim() || "project_id",
      repoUrl: env.COL_REPO_URL?.trim() || "repository_url",
      status: env.COL_STATUS?.trim() || "status",
      commitSha: env.COL_COMMIT_SHA?.trim() || "commit_sha",
      completionPercent: env.COL_COMPLETION?.trim() || "completion_percent",
      qualityScore: env.COL_QUALITY?.trim() || "quality_score",
      feedback: env.COL_FEEDBACK?.trim() || "feedback",
      evaluatedAt: env.COL_EVALUATED_AT?.trim() || "evaluated_at",
    },
  };
}

export interface SubmissionRow {
  id: string;
  projectId: string;
  repoUrl: string;
}

export class SupabaseTableClient {
  constructor(private readonly config: SupabaseTableConfig) {}

  private headers(): Record<string, string> {
    return {
      apikey: this.config.serviceRoleKey,
      Authorization: `Bearer ${this.config.serviceRoleKey}`,
      "Content-Type": "application/json",
    };
  }

  async fetchPending(limit = 5): Promise<SubmissionRow[]> {
    const { columns, table, pendingStatus, url } = this.config;
    const select = [columns.id, columns.projectId, columns.repoUrl].join(",");
    const endpoint = `${url}/rest/v1/${encodeURIComponent(table)}?${encodeURIComponent(columns.status)}=eq.${encodeURIComponent(pendingStatus)}&select=${encodeURIComponent(select)}&limit=${limit}`;

    const res = await fetch(endpoint, { headers: this.headers() });
    if (!res.ok) {
      throw new Error(`Supabase fetchPending failed (${res.status}): ${await res.text()}`);
    }
    const rows = (await res.json()) as Array<Record<string, unknown>>;
    return rows
      .map((r) => ({
        id: String(r[columns.id] ?? ""),
        projectId: String(r[columns.projectId] ?? ""),
        repoUrl: String(r[columns.repoUrl] ?? ""),
      }))
      .filter((r) => r.id && r.projectId && r.repoUrl);
  }

  async updateStatus(rowId: string, status: string, extraFields: Record<string, unknown> = {}): Promise<void> {
    const { columns, table, url } = this.config;
    const endpoint = `${url}/rest/v1/${encodeURIComponent(table)}?${encodeURIComponent(columns.id)}=eq.${encodeURIComponent(rowId)}`;
    const body = {
      [columns.status]: status,
      ...extraFields,
    };

    const res = await fetch(endpoint, {
      method: "PATCH",
      headers: { ...this.headers(), Prefer: "return=minimal" },
      body: JSON.stringify(body),
    });
    if (!res.ok) {
      throw new Error(`Supabase updateStatus failed (${res.status}): ${await res.text()}`);
    }
  }

  async saveEvaluationToRow(rowId: string, result: EvaluationResult): Promise<void> {
    const { columns } = this.config;
    await this.updateStatus(rowId, result.project_status, {
      [columns.commitSha]: result.commit_sha,
      [columns.completionPercent]: result.completion_percent,
      [columns.qualityScore]: result.quality_score,
      [columns.evaluatedAt]: result.evaluated_at,
      [columns.feedback]: {
        summary: result.summary,
        met_count: result.met_count,
        not_met_count: result.not_met_count,
        unverified_count: result.unverified_count,
        strengths: result.strengths,
        top_fixes: result.top_fixes,
        requirement_results: result.requirement_results,
        quality_dimensions: result.quality_dimensions,
      },
    });
  }

  async markProcessingError(rowId: string, message: string): Promise<void> {
    const { columns } = this.config;
    await this.updateStatus(rowId, "PROCESSING_ERROR", {
      [columns.evaluatedAt]: new Date().toISOString(),
      [columns.feedback]: {
        summary: "A technical issue prevented evaluation. This does not count as a failed attempt.",
        error: message,
      },
    });
  }
}
