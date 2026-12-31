import { timingSafeEqual } from "node:crypto";
import { readdirSync } from "node:fs";
import { createServer, IncomingMessage, ServerResponse } from "node:http";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { evaluateSubmission } from "./evaluate.js";
import { loadSupabaseConfigFromEnv, SupabaseTableClient } from "./supabase/supabase_client.js";

const __dirname = dirname(fileURLToPath(import.meta.url));
const MAX_BODY_BYTES = 1024 * 1024; // 1 MB

function countBriefs(): number {
  try {
    const dir = resolve(__dirname, "../../src/briefs");
    return readdirSync(dir).filter((f) => f.endsWith(".json")).length;
  } catch {
    return 0;
  }
}

function sendJson(res: ServerResponse, status: number, payload: unknown): void {
  const body = JSON.stringify(payload);
  res.writeHead(status, {
    "Content-Type": "application/json",
    "Content-Length": Buffer.byteLength(body),
  });
  res.end(body);
}

function readJsonBody(req: IncomingMessage): Promise<Record<string, unknown>> {
  return new Promise((resolveBody, reject) => {
    const chunks: Buffer[] = [];
    let total = 0;
    req.on("data", (chunk: Buffer) => {
      total += chunk.length;
      if (total > MAX_BODY_BYTES) {
        reject(new Error("Request body too large"));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on("end", () => {
      try {
        const raw = Buffer.concat(chunks).toString("utf8").trim();
        resolveBody(raw ? (JSON.parse(raw) as Record<string, unknown>) : {});
      } catch {
        reject(new Error("Invalid JSON body"));
      }
    });
    req.on("error", reject);
  });
}

function isAuthorized(req: IncomingMessage, expectedSecret: string | undefined): boolean {
  if (!expectedSecret) return true;
  const provided = req.headers["x-yaxora-webhook-secret"];
  if (typeof provided !== "string") return false;
  const a = Buffer.from(provided);
  const b = Buffer.from(expectedSecret);
  if (a.length !== b.length) return false;
  return timingSafeEqual(a, b);
}

export interface ExtractedPayload {
  submissionId?: string;
  projectId: string;
  repositoryUrl: string;
  status?: string;
}

export function extractSubmissionPayload(
  body: Record<string, unknown>,
  colMap = {
    id: process.env.COL_ID?.trim() || "id",
    projectId: process.env.COL_PROJECT_ID?.trim() || "project_id",
    repoUrl: process.env.COL_REPO_URL?.trim() || "repository_url",
    status: process.env.COL_STATUS?.trim() || "status",
  },
): ExtractedPayload {
  // Supports both Supabase Database Webhook ({ type, record }) and direct POST ({ project_id, repository_url })
  const record =
    body.record && typeof body.record === "object"
      ? (body.record as Record<string, unknown>)
      : body;

  const submissionId = record[colMap.id] ?? record.submission_id ?? record.id;
  const projectId = record[colMap.projectId] ?? record.project_id;
  const repositoryUrl = record[colMap.repoUrl] ?? record.repository_url;
  const status = record[colMap.status] ?? record.status;

  if (typeof projectId !== "string" || !projectId.trim()) {
    throw new Error("Missing project_id in request payload");
  }
  if (typeof repositoryUrl !== "string" || !repositoryUrl.trim()) {
    throw new Error("Missing repository_url in request payload");
  }

  return {
    submissionId: submissionId !== undefined ? String(submissionId) : undefined,
    projectId: projectId.trim(),
    repositoryUrl: repositoryUrl.trim(),
    status: typeof status === "string" ? status.trim() : undefined,
  };
}

export function createEvaluationServer() {
  const supabaseCfg = loadSupabaseConfigFromEnv();
  const supabase = supabaseCfg ? new SupabaseTableClient(supabaseCfg) : null;
  const webhookSecret = process.env.WEBHOOK_SECRET?.trim() || undefined;
  const pendingValue = supabaseCfg?.pendingStatus ?? "PENDING";

  return createServer(async (req, res) => {
    const urlPath = (req.url ?? "/").split("?")[0];

    if (req.method === "GET" && urlPath === "/health") {
      sendJson(res, 200, {
        ok: true,
        briefsLoaded: countBriefs(),
        supabaseConfigured: Boolean(supabase),
      });
      return;
    }

    if (req.method === "POST" && urlPath === "/evaluate") {
      if (!isAuthorized(req, webhookSecret)) {
        sendJson(res, 401, { error: "Unauthorized webhook request" });
        return;
      }

      let payload: ExtractedPayload;
      try {
        const body = await readJsonBody(req);
        payload = extractSubmissionPayload(body, supabaseCfg?.columns);
      } catch (err) {
        sendJson(res, 400, { error: err instanceof Error ? err.message : "Bad request" });
        return;
      }

      // Skip re-evaluating webhook UPDATE events that are already PASSED/IMPROVEMENT_REQUIRED/EVALUATING
      if (payload.status && payload.status !== pendingValue) {
        sendJson(res, 200, { skipped: true, reason: `Status is '${payload.status}', not '${pendingValue}'` });
        return;
      }

      try {
        if (supabase && payload.submissionId) {
          await supabase.updateStatus(payload.submissionId, "EVALUATING");
        }

        const result = await evaluateSubmission({
          projectId: payload.projectId,
          source: payload.repositoryUrl,
        });

        if (supabase && payload.submissionId) {
          await supabase.saveEvaluationToRow(payload.submissionId, result);
        }

        sendJson(res, 200, result);
      } catch (err) {
        const message = err instanceof Error ? err.message : "Evaluation failed";
        if (supabase && payload.submissionId) {
          await supabase.markProcessingError(payload.submissionId, message).catch(() => undefined);
        }
        sendJson(res, 500, { project_status: "PROCESSING_ERROR", error: message });
      }
      return;
    }

    sendJson(res, 404, { error: "Not found" });
  });
}

async function pollPendingOnce(supabase: SupabaseTableClient): Promise<void> {
  const rows = await supabase.fetchPending(5);
  for (const row of rows) {
    try {
      await supabase.updateStatus(row.id, "EVALUATING");
      const result = await evaluateSubmission({
        projectId: row.projectId,
        source: row.repoUrl,
      });
      await supabase.saveEvaluationToRow(row.id, result);
      console.log(`[poll] Evaluated ${row.id} (${row.projectId}) -> ${result.project_status}`);
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Unknown error";
      await supabase.markProcessingError(row.id, msg).catch(() => undefined);
      console.error(`[poll] Error on ${row.id}:`, msg);
    }
  }
}

// Start server when run directly
if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const port = Number(process.env.PORT || 8080);
  const server = createEvaluationServer();
  server.listen(port, () => {
    console.log(`YAXORA Evaluation API listening on port ${port} (${countBriefs()} briefs loaded)`);
  });

  const pollMs = Number(process.env.POLL_INTERVAL_MS || 0);
  const supabaseCfg = loadSupabaseConfigFromEnv();
  if (pollMs > 0 && supabaseCfg) {
    const client = new SupabaseTableClient(supabaseCfg);
    setInterval(() => {
      pollPendingOnce(client).catch((e) => console.error("[poll] sweep error:", e));
    }, pollMs);
    console.log(`Background Supabase polling enabled every ${pollMs}ms`);
  }
}
