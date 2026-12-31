// Pushes verified PROJECT_CATALOG (160 projects, 872 requirements, 160 plan mappings)
// directly to the hosted Supabase project using credentials from .env.local.
// NEVER logs or prints secret keys.
//
// Run: node supabase/seed/push_projects_to_supabase.mjs

import fs from "node:fs";
import path from "node:path";
import { createClient } from "@supabase/supabase-js";

const ROOT = process.cwd();

function loadEnvLocal() {
  const envPath = path.join(ROOT, ".env.local");
  if (!fs.existsSync(envPath)) {
    throw new Error(".env.local not found.");
  }
  const lines = fs.readFileSync(envPath, "utf8").split(/\r?\n/);
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eq = trimmed.indexOf("=");
    if (eq === -1) continue;
    const key = trimmed.slice(0, eq).trim();
    const val = trimmed.slice(eq + 1).trim();
    if (!process.env[key]) {
      process.env[key] = val;
    }
  }
}

function extractProjectCatalog() {
  const filePath = path.join(ROOT, "src", "lib", "dashboard", "project-catalog.ts");
  const src = fs.readFileSync(filePath, "utf8");
  const idx = src.indexOf("export const PROJECT_CATALOG:");
  if (idx === -1) throw new Error("PROJECT_CATALOG marker not found.");
  const start = src.indexOf("=", idx) + 1;
  let depth = 0;
  let started = false;
  let inStr = null;
  let escaped = false;
  let end = -1;
  for (let i = start; i < src.length; i++) {
    const ch = src[i];
    if (inStr) {
      if (escaped) escaped = false;
      else if (ch === "\\") escaped = true;
      else if (ch === inStr) inStr = null;
      continue;
    }
    if (ch === '"' || ch === "'" || ch === "`") {
      inStr = ch;
      continue;
    }
    if (ch === "{" || ch === "[") {
      depth++;
      started = true;
    } else if (ch === "}" || ch === "]") {
      depth--;
      if (started && depth === 0) {
        end = i + 1;
        break;
      }
    }
  }
  if (end === -1) throw new Error("Could not parse PROJECT_CATALOG JSON.");
  return JSON.parse(src.slice(start, end).trim());
}

async function main() {
  loadEnvLocal();
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !serviceKey) {
    throw new Error("Missing NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY.");
  }

  const supabase = createClient(url, serviceKey, {
    auth: { autoRefreshToken: false, persistSession: false },
  });

  const [domainsRes, tiersRes, plansRes] = await Promise.all([
    supabase.from("internship_domains").select("id, slug"),
    supabase.from("internship_tiers").select("id, tier_order"),
    supabase.from("internship_plans").select("id, days"),
  ]);

  if (domainsRes.error) throw domainsRes.error;
  if (tiersRes.error) throw tiersRes.error;
  if (plansRes.error) throw plansRes.error;

  const domainMap = new Map(domainsRes.data.map((d) => [d.slug, d.id]));
  const tierMap = new Map(tiersRes.data.map((t) => [Number(t.tier_order), t.id]));
  const planMap = new Map(plansRes.data.map((p) => [Number(p.days), p.id]));

  const catalog = extractProjectCatalog();

  const projectRows = [];
  const mappingMeta = [];
  const reqMeta = [];

  for (const [domainSlug, plansObj] of Object.entries(catalog)) {
    const domainId = domainMap.get(domainSlug);
    if (!domainId) throw new Error(`Missing domain in DB: ${domainSlug}`);

    for (const [daysStr, entries] of Object.entries(plansObj)) {
      const planId = planMap.get(Number(daysStr));
      if (!planId) throw new Error(`Missing plan in DB for days: ${daysStr}`);

      for (const entry of entries) {
        const tierId = tierMap.get(Number(entry.tierOrder));
        if (!tierId) throw new Error(`Missing tier in DB for order: ${entry.tierOrder}`);

        projectRows.push({
          code: entry.code,
          version: 1,
          domain_id: domainId,
          tier_id: tierId,
          theme_code: entry.themeCode,
          title: entry.title,
          overview: entry.overview,
          core_stack: entry.coreStack,
          alternatives: entry.alternatives,
          deliverables: entry.deliverables,
          is_active: true,
        });

        mappingMeta.push({
          code: entry.code,
          domain_id: domainId,
          plan_id: planId,
          sequence_order: entry.tierOrder,
        });

        entry.requirements.forEach((req, idx) => {
          reqMeta.push({
            code: entry.code,
            req_code: req.id,
            sort_order: idx + 1,
            requirement_text: req.text,
            evidence_hint: req.evidence,
            is_mandatory: true,
          });
        });
      }
    }
  }

  // 1. Upsert projects
  const { data: upsertedProjects, error: projErr } = await supabase
    .from("projects")
    .upsert(projectRows, { onConflict: "code,version" })
    .select("id, code");
  if (projErr) throw projErr;

  const projectIdByCode = new Map(upsertedProjects.map((p) => [p.code, p.id]));

  // 2. Upsert requirements in batches
  const reqRows = reqMeta.map((r) => ({
    project_id: projectIdByCode.get(r.code),
    req_code: r.req_code,
    sort_order: r.sort_order,
    requirement_text: r.requirement_text,
    evidence_hint: r.evidence_hint,
    is_mandatory: r.is_mandatory,
  }));

  for (let i = 0; i < reqRows.length; i += 200) {
    const batch = reqRows.slice(i, i + 200);
    const { error: reqErr } = await supabase
      .from("project_requirements")
      .upsert(batch, { onConflict: "project_id,req_code" });
    if (reqErr) throw reqErr;
  }

  // 3. Upsert plan mappings
  const planProjectRows = mappingMeta.map((m) => ({
    domain_id: m.domain_id,
    plan_id: m.plan_id,
    project_id: projectIdByCode.get(m.code),
    sequence_order: m.sequence_order,
    is_active: true,
  }));

  const { error: mapErr } = await supabase
    .from("plan_projects")
    .upsert(planProjectRows, { onConflict: "domain_id,plan_id,sequence_order" });
  if (mapErr) throw mapErr;

  console.log(
    `Seeded successfully: ${upsertedProjects.length} projects, ${reqRows.length} requirements, ${planProjectRows.length} plan mappings.`
  );
}

main().catch((err) => {
  console.error("Seed failed:", err.message || err);
  process.exit(1);
});
