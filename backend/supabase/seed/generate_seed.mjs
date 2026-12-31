// Generates deterministic, idempotent SQL seed files from the real YAXORA frontend data.
// Run with: node supabase/seed/generate_seed.mjs
// Does NOT invent any project briefs or fabricate any student data.

import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const SEED_DIR = path.join(ROOT, "supabase", "seed");

function sqlStr(val) {
  if (val === null || val === undefined) return "null";
  return `'${String(val).replace(/'/g, "''")}'`;
}

function sqlTextArray(arr) {
  if (!arr || arr.length === 0) return "'{}'::text[]";
  const items = arr.map((item) => sqlStr(item)).join(", ");
  return `array[${items}]::text[]`;
}

function sqlJsonb(obj) {
  return `${sqlStr(JSON.stringify(obj))}::jsonb`;
}

function extractExportedValue(filePath, marker) {
  const src = fs.readFileSync(filePath, "utf8");
  const idx = src.indexOf(marker);
  if (idx === -1) throw new Error(`Marker not found in ${filePath}: ${marker}`);
  const eqIdx = src.indexOf("=", idx);
  const start = eqIdx + 1;
  // Find matching closing brace/bracket
  let depth = 0;
  let started = false;
  let inStr = null;
  let escaped = false;
  let end = -1;
  for (let i = start; i < src.length; i++) {
    const ch = src[i];
    if (inStr) {
      if (escaped) {
        escaped = false;
      } else if (ch === "\\") {
        escaped = true;
      } else if (ch === inStr) {
        inStr = null;
      }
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
  if (end === -1) throw new Error(`Could not parse value for ${marker} in ${filePath}`);
  return src.slice(start, end).trim();
}

// 1. Static catalogue aligned with src/content/internshipFields.ts, tiers.ts, plans.ts, rules.ts
const DOMAINS = [
  {
    number: "01",
    slug: "full-stack-development",
    name: "Full Stack Development",
    category: "build",
    description:
      "Build complete applications from start to finish: the interface people see, the server logic behind it and the database that stores the data. You will design, connect and deliver a working product.",
    focusAreas: ["Front end", "Back end", "Databases", "APIs"],
    iconKey: "full-stack",
  },
  {
    number: "02",
    slug: "web-development",
    name: "Web Development",
    category: "build",
    description:
      "Design and build fast, responsive websites with clean structure and polished interfaces. You will focus on how a site looks, behaves and performs across screens and devices.",
    focusAreas: ["Responsive design", "Accessibility", "Performance", "Interactivity"],
    iconKey: "web-dev",
  },
  {
    number: "03",
    slug: "data-science-analytics",
    name: "Data Science & Analytics",
    category: "data-ai",
    description:
      "Collect, clean and analyse data of your own, then turn the numbers into clear findings. You will practise asking the right questions and communicating what the data shows.",
    focusAreas: ["Data cleaning", "Analysis", "Visualisation", "Insights"],
    iconKey: "data-science",
  },
  {
    number: "04",
    slug: "ai-machine-learning",
    name: "AI & Machine Learning",
    category: "data-ai",
    description:
      "Build and evaluate machine learning models that learn from data. You will prepare your data, train and test models, and explain how well they perform and why.",
    focusAreas: ["Data preparation", "Model training", "Evaluation", "Experimentation"],
    iconKey: "ai-ml",
  },
  {
    number: "05",
    slug: "agentic-ai",
    name: "Agentic AI",
    category: "data-ai",
    description:
      "Build AI agents that plan steps, use tools and complete tasks on their own. You will design how an agent reasons, takes action and recovers when something goes wrong.",
    focusAreas: ["Agent design", "Tool use", "Workflows", "Reliability"],
    iconKey: "agentic-ai",
  },
  {
    number: "06",
    slug: "cybersecurity",
    name: "Cybersecurity",
    category: "secure-operate",
    description:
      "Learn to build more secure systems by understanding how they fail. You will find weaknesses in systems you build, apply protections and document how you fixed them.",
    focusAreas: ["Secure coding", "Vulnerabilities", "Authentication", "Threat thinking"],
    iconKey: "cybersecurity",
  },
  {
    number: "07",
    slug: "mobile-development",
    name: "Mobile App Development",
    category: "build",
    description:
      "Design and build mobile applications with real features and clean structure. You will plan screens, manage data and deliver an app that works smoothly on a device.",
    focusAreas: ["App screens", "Navigation", "Data handling", "User experience"],
    iconKey: "mobile-dev",
  },
  {
    number: "08",
    slug: "devops",
    name: "DevOps",
    category: "secure-operate",
    description:
      "Automate how software moves from code to a running product. You will set up building, testing and deployment workflows and keep the result reliable.",
    focusAreas: ["Automation", "CI/CD", "Containers", "Monitoring"],
    iconKey: "devops",
  },
];

// Exact requirement counts per spec: 4, 5, 6, 7, 8, 9
const TIERS = [
  {
    order: 1,
    slug: "beginner",
    name: "Beginner",
    description: "Core concepts and a single, well-defined project. No prior experience needed.",
    conceptsCombined: "1 core concept",
    exactReq: 4,
  },
  {
    order: 2,
    slug: "intermediate",
    name: "Intermediate",
    description: "Combine several concepts into a more complete project with more requirements.",
    conceptsCombined: "2–3 concepts",
    exactReq: 5,
  },
  {
    order: 3,
    slug: "advanced",
    name: "Advanced",
    description: "Design decisions, edge cases and quality matter. Expect independent problem-solving.",
    conceptsCombined: "3–4 concepts + integration",
    exactReq: 6,
  },
  {
    order: 4,
    slug: "advanced-plus",
    name: "Advanced+",
    description: "Larger scope, more demanding requirements and higher quality standards.",
    conceptsCombined: "3–4 concepts + edge cases",
    exactReq: 7,
  },
  {
    order: 5,
    slug: "expert",
    name: "Expert",
    description: "Complex, multi-part projects that need real architectural thinking.",
    conceptsCombined: "4+ concepts + architecture",
    exactReq: 8,
  },
  {
    order: 6,
    slug: "capstone",
    name: "Capstone",
    description: "Your most demanding project. Bring everything together into one portfolio-grade piece.",
    conceptsCombined: "4+ concepts, full integration",
    exactReq: 9,
  },
];

const PLANS = [
  { slug: "15-beginner", days: 15, tierSlug: "beginner", priceInr: 199, projects: 2, paceDays: 7, themes: ["T1", "T2"], popular: false, bestValue: false },
  { slug: "30-intermediate", days: 30, tierSlug: "intermediate", priceInr: 399, projects: 2, paceDays: 15, themes: ["T3", "T4"], popular: false, bestValue: false },
  { slug: "45-advanced", days: 45, tierSlug: "advanced", priceInr: 599, projects: 3, paceDays: 15, themes: ["T2", "T3", "T4"], popular: false, bestValue: false },
  { slug: "60-advanced-plus", days: 60, tierSlug: "advanced-plus", priceInr: 799, projects: 3, paceDays: 20, themes: ["T4", "T5", "T6"], popular: true, bestValue: false },
  { slug: "90-expert", days: 90, tierSlug: "expert", priceInr: 1199, projects: 4, paceDays: 22, themes: ["T5", "T6", "T1", "T2"], popular: false, bestValue: false },
  { slug: "180-capstone", days: 180, tierSlug: "capstone", priceInr: 1999, projects: 6, paceDays: 30, themes: ["T6", "T1", "T2", "T3", "T4", "T5"], popular: false, bestValue: true },
];

const ADMIN_ROLES = [
  { slug: "super_admin", name: "Super Admin", description: "Full platform access", permissions: ["*"] },
  { slug: "ops_admin", name: "Operations Admin", description: "Manage internships, projects, and student support", permissions: ["domains:write", "projects:write", "enrollments:read", "tickets:write", "certificates:read"] },
  { slug: "finance_admin", name: "Finance Admin", description: "Monitor payments, invoices, and refunds", permissions: ["payments:read", "refunds:write", "invoices:read"] },
  { slug: "support_agent", name: "Support Agent", description: "Respond to tickets and contact messages", permissions: ["tickets:write", "contact:write"] },
];

// Build seed 0001: catalogue, tiers, plans, admin roles, academy placeholder facts
const catLines = [
  "-- Seed: 0001_catalogue_and_cms.sql",
  "-- Auto-generated by supabase/seed/generate_seed.mjs",
  "-- Idempotent seed for non-sensitive YAXORA catalogue, tiers, plans, and admin roles.",
  "-- Contains NO fabricated student records.",
  "",
  "-- 1. Admin roles",
  ...ADMIN_ROLES.map(
    (r) =>
      `insert into public.admin_roles (slug, name, description, permissions) values (${sqlStr(r.slug)}, ${sqlStr(r.name)}, ${sqlStr(r.description)}, ${sqlTextArray(r.permissions)}) on conflict (slug) do update set name = excluded.name, description = excluded.description, permissions = excluded.permissions;`
  ),
  "",
  "-- 2. Internship Domains (8 fields)",
  ...DOMAINS.map(
    (d, i) =>
      `insert into public.internship_domains (display_number, slug, name, category, description, focus_areas, icon_key, sort_order, is_active) values (${sqlStr(d.number)}, ${sqlStr(d.slug)}, ${sqlStr(d.name)}, ${sqlStr(d.category)}, ${sqlStr(d.description)}, ${sqlTextArray(d.focusAreas)}, ${sqlStr(d.iconKey)}, ${i + 1}, true) on conflict (slug) do update set display_number = excluded.display_number, name = excluded.name, category = excluded.category, description = excluded.description, focus_areas = excluded.focus_areas, icon_key = excluded.icon_key, sort_order = excluded.sort_order;`
  ),
  "",
  "-- 3. Internship Tiers (exact requirement counts: 4, 5, 6, 7, 8, 9)",
  ...TIERS.map(
    (t) =>
      `insert into public.internship_tiers (tier_order, slug, name, description, concepts_combined, exact_requirements_count) values (${t.order}, ${sqlStr(t.slug)}, ${sqlStr(t.name)}, ${sqlStr(t.description)}, ${sqlStr(t.conceptsCombined)}, ${t.exactReq}) on conflict (slug) do update set tier_order = excluded.tier_order, name = excluded.name, description = excluded.description, concepts_combined = excluded.concepts_combined, exact_requirements_count = excluded.exact_requirements_count;`
  ),
  "",
  "-- 4. Internship Plans (15..180 days, INR 199..1999)",
  ...PLANS.map(
    (p, i) =>
      `insert into public.internship_plans (slug, days, tier_id, price_inr, currency, project_count, pace_days, grace_period_days, theme_sequence, is_popular, is_best_value, is_active, sort_order) values (${sqlStr(p.slug)}, ${p.days}, (select id from public.internship_tiers where slug = ${sqlStr(p.tierSlug)}), ${p.priceInr}, 'INR', ${p.projects}, ${p.paceDays}, 3, ${sqlTextArray(p.themes)}, ${p.popular}, ${p.bestValue}, true, ${i + 1}) on conflict (slug) do update set days = excluded.days, tier_id = excluded.tier_id, price_inr = excluded.price_inr, project_count = excluded.project_count, pace_days = excluded.pace_days, grace_period_days = excluded.grace_period_days, theme_sequence = excluded.theme_sequence, is_popular = excluded.is_popular, is_best_value = excluded.is_best_value, sort_order = excluded.sort_order;`
  ),
  "",
  "-- 5. Academy placeholder category & announcement block (no fabricated courses)",
  `insert into public.site_content_blocks (page_key, block_key, title, content, sort_order, is_published) values ('academy', 'overview', 'YAXORA Academy', ${sqlJsonb({ status: "coming_soon", duration_days: 45, price_inr: 4999, delivery_mode: "live_batch" })}, 1, true) on conflict (page_key, block_key) do update set title = excluded.title, content = excluded.content;`,
  "",
];

fs.writeFileSync(path.join(SEED_DIR, "0001_catalogue_and_cms.sql"), catLines.join("\n"), "utf8");

// 2. Parse REAL projects from src/lib/dashboard/project-catalog.ts (160 projects, zero invented data)
const catalogPath = path.join(ROOT, "src", "lib", "dashboard", "project-catalog.ts");
const jsonText = extractExportedValue(catalogPath, "export const PROJECT_CATALOG:");
const catalog = JSON.parse(jsonText);

const projLines = [
  "-- Seed: 0002_projects_and_plan_mappings.sql",
  "-- Auto-generated from verified src/lib/dashboard/project-catalog.ts (160 projects).",
  "-- Idempotent: safe to re-run without duplicating rows.",
  "-- Contains NO fabricated student records or evaluation scores.",
  "",
];

let projectCount = 0;
let requirementCount = 0;
let mappingCount = 0;

for (const [domainSlug, plansObj] of Object.entries(catalog)) {
  for (const [daysStr, entries] of Object.entries(plansObj)) {
    const plan = PLANS.find((p) => String(p.days) === daysStr);
    if (!plan) continue;
    for (const entry of entries) {
      projectCount++;
      const tier = TIERS.find((t) => t.order === entry.tierOrder);
      if (!tier) throw new Error(`Unknown tier order ${entry.tierOrder} for ${entry.code}`);

      projLines.push(
        `insert into public.projects (code, version, domain_id, tier_id, theme_code, title, overview, core_stack, alternatives, deliverables, is_active)` +
          ` values (${sqlStr(entry.code)}, 1,` +
          ` (select id from public.internship_domains where slug = ${sqlStr(domainSlug)}),` +
          ` (select id from public.internship_tiers where tier_order = ${entry.tierOrder}),` +
          ` ${sqlStr(entry.themeCode)}, ${sqlStr(entry.title)}, ${sqlStr(entry.overview)},` +
          ` ${sqlTextArray(entry.coreStack)}, ${sqlTextArray(entry.alternatives)}, ${sqlTextArray(entry.deliverables)}, true)` +
          ` on conflict (code, version) do update set title = excluded.title, overview = excluded.overview, core_stack = excluded.core_stack, alternatives = excluded.alternatives, deliverables = excluded.deliverables;`
      );

      entry.requirements.forEach((req, rIdx) => {
        requirementCount++;
        projLines.push(
          `insert into public.project_requirements (project_id, req_code, sort_order, requirement_text, evidence_hint, is_mandatory)` +
            ` values ((select id from public.projects where code = ${sqlStr(entry.code)} and version = 1),` +
            ` ${sqlStr(req.id)}, ${rIdx + 1}, ${sqlStr(req.text)}, ${sqlStr(req.evidence)}, true)` +
            ` on conflict (project_id, req_code) do update set sort_order = excluded.sort_order, requirement_text = excluded.requirement_text, evidence_hint = excluded.evidence_hint;`
        );
      });

      mappingCount++;
      projLines.push(
        `insert into public.plan_projects (domain_id, plan_id, project_id, sequence_order, is_active)` +
          ` values ((select id from public.internship_domains where slug = ${sqlStr(domainSlug)}),` +
          ` (select id from public.internship_plans where slug = ${sqlStr(plan.slug)}),` +
          ` (select id from public.projects where code = ${sqlStr(entry.code)} and version = 1),` +
          ` ${entry.tierOrder}, true)` +
          ` on conflict (domain_id, plan_id, sequence_order) do update set project_id = excluded.project_id, is_active = excluded.is_active;`
      );
      projLines.push("");
    }
  }
}

fs.writeFileSync(path.join(SEED_DIR, "0002_projects_and_plan_mappings.sql"), projLines.join("\n"), "utf8");

console.log(
  `Generated seeds: ${DOMAINS.length} domains, ${TIERS.length} tiers, ${PLANS.length} plans, ${projectCount} projects, ${requirementCount} requirements, ${mappingCount} plan mappings.`
);
