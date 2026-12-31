// DEV-ONLY CLI helper to mark a test submission as 'passed' or 'needs_changes'
// so sequential project unlocking can be tested before the evaluation engine exists.
// NEVER expose this as an API route. Refuses to run outside development.
//
// Usage:
//   node scripts/dev-mark-submission.mjs <submission_id> <passed|needs_changes>

import fs from "node:fs";
import path from "node:path";
import { createClient } from "@supabase/supabase-js";

const DEV_PROJECT_REF = "sfhrfsbhhhcivzliyawp";

function loadEnvLocal() {
  const envPath = path.join(process.cwd(), ".env.local");
  if (!fs.existsSync(envPath)) return;
  for (const line of fs.readFileSync(envPath, "utf8").split(/\r?\n/)) {
    const t = line.trim();
    if (!t || t.startsWith("#")) continue;
    const eq = t.indexOf("=");
    if (eq === -1) continue;
    const k = t.slice(0, eq).trim();
    const v = t.slice(eq + 1).trim();
    if (!process.env[k]) process.env[k] = v;
  }
}

async function main() {
  loadEnvLocal();

  if (process.env.NODE_ENV === "production") {
    console.error("REFUSED: dev-mark-submission.mjs cannot run when NODE_ENV=production.");
    process.exit(1);
  }

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY || "";

  if (!url.includes(DEV_PROJECT_REF)) {
    console.error(`REFUSED: Target Supabase URL is not yaxora-development (${DEV_PROJECT_REF}).`);
    process.exit(1);
  }

  const [submissionId, verdict] = process.argv.slice(2);
  if (!submissionId || (verdict !== "passed" && verdict !== "needs_changes")) {
    console.error("Usage: node scripts/dev-mark-submission.mjs <submission_id> <passed|needs_changes>");
    process.exit(1);
  }

  const admin = createClient(url, serviceKey, {
    auth: { autoRefreshToken: false, persistSession: false },
  });

  const { data: sub, error: subErr } = await admin
    .from("submissions")
    .select("id, enrollment_id, enrollment_project_id, attempt_number")
    .eq("id", submissionId)
    .maybeSingle();

  if (subErr || !sub) {
    console.error("Submission not found:", subErr?.message || submissionId);
    process.exit(1);
  }

  const nowIso = new Date().toISOString();
  const todayIst = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());

  await admin
    .from("evaluations")
    .update({
      status: "completed",
      verdict,
      evaluated_at: nowIso,
      evaluated_at_ist: todayIst,
    })
    .eq("submission_id", sub.id);

  await admin
    .from("submissions")
    .update({
      status: verdict === "passed" ? "evaluated_passed" : "evaluated_needs_changes",
      updated_at: nowIso,
    })
    .eq("id", sub.id);

  const { data: ep } = await admin
    .from("enrollment_projects")
    .update({
      status: verdict,
      passed_at: verdict === "passed" ? nowIso : null,
      updated_at: nowIso,
    })
    .eq("id", sub.enrollment_project_id)
    .select("id, enrollment_id, sequence_order")
    .single();

  if (verdict === "passed" && ep) {
    // Unlock next project in sequence if any
    const { data: nextEp } = await admin
      .from("enrollment_projects")
      .select("id, status")
      .eq("enrollment_id", ep.enrollment_id)
      .eq("sequence_order", ep.sequence_order + 1)
      .maybeSingle();

    if (nextEp && nextEp.status === "locked") {
      await admin
        .from("enrollment_projects")
        .update({ status: "open", unlocked_at: nowIso, updated_at: nowIso })
        .eq("id", nextEp.id);
    }

    // If all projects passed, mark enrollment all_passed
    const { data: allEps } = await admin
      .from("enrollment_projects")
      .select("status")
      .eq("enrollment_id", ep.enrollment_id);

    if (allEps && allEps.length > 0 && allEps.every((p) => p.status === "passed")) {
      await admin
        .from("enrollments")
        .update({ status: "all_passed", all_projects_passed_at: nowIso, updated_at: nowIso })
        .eq("id", ep.enrollment_id);
    }
  }

  console.log(`Updated submission ${sub.id} -> ${verdict}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
