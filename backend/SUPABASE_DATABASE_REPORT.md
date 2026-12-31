# YAXORA — Complete Database & Supabase Setup Report

> **Generated from live Supabase inspection on:** `2026-12-31`  
> **Hosted Project:** `yaxora-development` (`sfhrfsbhhhcivzliyawp`)  
> **Region:** `eu-west-2`  
> **Database Engine:** PostgreSQL `17.12.0.012` (`ACTIVE_HEALTHY`)  
> **Security:** `39 / 39` tables in `public` have **Row Level Security (RLS) enabled**  
> **Total Schema Size:** `39` tables · `449` columns · `9` applied migrations · `6` functions

---

## 1. Hosted Project & Environment Setup

| Setting | Value |
|---|---|
| Project Name | `yaxora-development` |
| Project Ref / ID | `sfhrfsbhhhcivzliyawp` |
| Region | `eu-west-2` |
| DB Host | `db.sfhrfsbhhhcivzliyawp.supabase.co` |
| Postgres Version | `17.12.0.012` (GA) |
| Supabase Plugin (MCP) | Installed & connected (`supabase_mcp`) |

### Local Environment Variables (`.env.local` — values intentionally omitted)
- `NEXT_PUBLIC_SUPABASE_URL` — **SET** (public project URL)
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` — **SET** (publishable/anon key — safe for browser/SSR, enforces RLS)
- `SUPABASE_SERVICE_ROLE_KEY` — **SET** (server-only secret key — never expose with `NEXT_PUBLIC_`)
- `NEXT_PUBLIC_SITE_URL` — **SET** (`http://localhost:3000` for local OAuth/email redirects)
- Git safety: `.gitignore` excludes `.env*` except `.env.example`.

### Supabase Client Helpers in Repo
| File | Role |
|---|---|
| `src/lib/supabase/client.ts` | Browser client (`@supabase/ssr`) using `NEXT_PUBLIC_SUPABASE_ANON_KEY` |
| `src/lib/supabase/server.ts` | Server Component / Route Handler SSR client using cookie storage |
| `src/lib/supabase/admin.ts` | Server-only Service Role client (throws if called in browser) |

---

## 2. Applied Migrations (Live vs Local)

| # | Live Version | Migration Name | Local File |
|---:|---|---|---|
| 1 | `20261230174803` | `student_profiles` | `supabase/migrations/0001_student_profiles.sql` |
| 2 | `20261230174815` | `academy_waitlist` | `supabase/migrations/001_academy_waitlist.sql` |
| 3 | `20261230174833` | `extensions_and_core_auth` | `supabase/migrations/0002_extensions_and_core_auth.sql` |
| 4 | `20261230174853` | `catalogue_and_cms` | `supabase/migrations/0003_catalogue_and_cms.sql` |
| 5 | `20261230174943` | `enrollments_submissions_evaluations` | `supabase/migrations/0004_enrollments_submissions_evaluations.sql` |
| 6 | `20261230175000` | `payments_and_certificates` | `supabase/migrations/0005_payments_and_certificates.sql` |
| 7 | `20261230175024` | `academy_admin_support` | `supabase/migrations/0006_academy_admin_support.sql` |
| 8 | `20261230175045` | `rls_and_security_policies` | `supabase/migrations/0007_rls_and_security_policies.sql` |
| 9 | `20261230175208` | `explicit_grants` | `supabase/migrations/0008_explicit_grants.sql` |

> **Why `0008_explicit_grants.sql` exists:** Supabase Postgres 17 hardened defaults omit explicit DML privileges (`SELECT/INSERT/UPDATE/DELETE`) on new `public` tables for `anon`, `authenticated`, and `service_role`. Migration `0008` grants least-privilege table access while RLS remains the row-level gatekeeper.

---

## 3. Live Row Counts & Data Verification

| Table | Live Rows | Status |
|---|---:|---|
| `admin_roles` | **4** | Seeded (`super_admin`, `ops_admin`, `finance_admin`, `support_agent`) |
| `internship_domains` | **8** | Seeded (all 8 YAXORA internship fields) |
| `internship_tiers` | **6** | Seeded (Beginner → Capstone) |
| `internship_plans` | **6** | Seeded (15–180 days, ₹199–₹1,999) |
| `projects` | **160** | Seeded from verified `src/lib/dashboard/project-catalog.ts` |
| `project_requirements` | **872** | Seeded (verified exact count per tier below) |
| `plan_projects` | **160** | Seeded (domain × plan × sequence mappings) |
| `site_content_blocks` | **1** | Seeded (Academy `coming_soon` overview block) |
| `site_faqs` | 0 | Ready (not yet seeded from `src/content/faq.ts`) |
| `referral_codes` | 0 | Ready (no live referral codes created yet) |
| `profiles` | 0 | Clean (no fabricated students) |
| `enrollments` | 0 | Clean |
| `certificates` | 0 | Clean |
| `academy_waitlist` | 0 | Ready for live submissions |
| `contact_messages` | 0 | Ready for live submissions |

### Exact Tier Requirement Counts (Verified in Live Postgres)

| Tier Order | Tier Name | Expected | Min Actual | Max Actual |
|---:|---|---:|---:|---:|
| 1 | Beginner | 4 | 4 | 4 |
| 2 | Intermediate | 5 | 5 | 5 |
| 3 | Advanced | 6 | 6 | 6 |
| 4 | Advanced+ | 7 | 7 | 7 |
| 5 | Expert | 8 | 8 | 8 |
| 6 | Capstone | 9 | 9 | 9 |

### Seed Scripts (`supabase/seed/`)
- `supabase/seed/generate_seed.mjs` — generates deterministic SQL seed files from real repo content
- `supabase/seed/0001_catalogue_and_cms.sql` — admin roles, domains, tiers, plans, Academy block
- `supabase/seed/0002_projects_and_plan_mappings.sql` — 160 projects, 872 requirements, 160 plan mappings
- `supabase/seed/push_projects_to_supabase.mjs` — pushes `PROJECT_CATALOG` directly to Supabase via service role key (never logs secrets)

---

## 4. Database Functions & Security Triggers (`public`)

| Function | SECURITY DEFINER | Purpose |
|---|---|---|
| `handle_new_user()` | Yes | Auto-creates `public.profiles` row (incl. `certificate_name`) on `auth.users` signup |
| `is_admin(uuid)` | Yes | Checks active admin role via `profiles.role = 'admin'` or `admin_role_assignments` |
| `has_admin_permission(text, uuid)` | Yes | Checks granular RBAC permission slug (`*` / `super_admin` or named permission) |
| `prevent_profile_privilege_escalation()` | Yes | **Fixes 0001 gap:** blocks non-admin/non-service-role users from changing `role`, `account_status`, `deleted_at`, or `id` |
| `verify_certificate(text)` | Yes | Public RPC (`anon` + `authenticated`) returning **only** public certificate fields and logging lookups in `certificate_verifications` |
| `set_updated_at()` | No | Shared `BEFORE UPDATE` trigger keeping `updated_at` current |

---

## 5. Key Business Rules Enforced in Postgres

- **One active internship per student:** Partial unique index `idx_enrollments_one_active_per_user` on `enrollments(user_id)` where `status in ('awaiting_confirmation', 'active', 'grace_period')`.
- **Exact tier requirement counts:** `internship_tiers_req_count_check` enforces `exact_requirements_count = tier_order + 3`.
- **Payment safety:** `payments` stores zero card/UPI/banking secrets; `idx_payments_one_paid_per_enrollment` prevents double-paid records; `payment_webhook_events` deduplicates by `(gateway, event_id)`; supports `razorpay` & `cashfree`.
- **Certificate ID integrity:** `certificates_id_format_check` enforces `^YX-[0-9]{2}-[2-9A-HJKMNP-Z]{4}-[2-9A-HJKMNP-Z]{4}$`.
- **Historical snapshots:** `enrollments` snapshots price/duration/grace days; `certificates` snapshots recipient name, domain name, tier, and dates.
- **Sequential unlocking & 3-day grace:** `enrollment_projects` tracks `sequence_order` (`1..6`); `enrollments` tracks `start_date`, `end_date`, and `final_submission_date`.
- **No role escalation / cheating:** Students cannot mutate `role`, `account_status`, `payments`, `evaluations`, `evaluation_requirement_results`, or `certificates`.

---

## 6. Next.js API Routes & Wired Services

| API Route | Client Module | Backing Table / RPC |
|---|---|---|
| `GET /api/catalog` | — | `internship_domains`, `internship_tiers`, `internship_plans` |
| `POST /api/contact` | `src/lib/contact.ts` | `public.contact_messages` |
| `POST /api/referrals/validate` | `src/lib/referral.ts` | `public.referral_codes` (server-only via service role) |
| `GET / POST /api/enrollments` | `src/lib/enrollment.ts` | `enrollments`, `enrollment_projects`, `plan_projects` |
| `GET /api/verify/[certificateId]` | `src/lib/certificates.ts` | `rpc("verify_certificate")` |
| `GET /auth/callback` | Auth flow | Supabase SSR session exchange + `profiles.profile_completed` check |

---

## 7. Complete Live Schema Reference (All 39 Tables · 449 Columns)

All 39 tables reside in schema `public` and have **RLS enabled (`rowsecurity = true`)**.

### A. Authentication, Profiles, Consents & Admin RBAC

#### `public.profiles` (25 columns)
| Column | Type | Nullable | Default |
|---|---|---|---|
| `id` | `uuid` | NO | — |
| `full_name` | `text` | NO | — |
| `email` | `text` | NO | — |
| `avatar_url` | `text` | YES | — |
| `phone_number` | `text` | YES | — |
| `country` | `text` | YES | `'India'::text` |
| `student_category` | `text` | YES | — |
| `education_level` | `text` | YES | — |
| `field_of_study` | `text` | YES | — |
| `institution_name` | `text` | YES | — |
| `is_under_18` | `boolean` | NO | `false` |
| `parental_consent_confirmed` | `boolean` | NO | `false` |
| `profile_completed` | `boolean` | NO | `false` |
| `role` | `text` | NO | `'student'::text` |
| `created_at` | `timestamp with time zone` | NO | `now()` |
| `updated_at` | `timestamp with time zone` | NO | `now()` |
| `certificate_name` | `text` | YES | — |
| `graduation_year` | `text` | YES | — |
| `github_username` | `text` | YES | — |
| `account_status` | `text` | NO | `'active'::text` |
| `terms_accepted_at` | `timestamp with time zone` | YES | — |
| `privacy_policy_accepted_at` | `timestamp with time zone` | YES | — |
| `marketing_opt_in` | `boolean` | NO | `false` |
| `preferences` | `jsonb` | NO | `'{}'::jsonb` |
| `deleted_at` | `timestamp with time zone` | YES | — |

#### `public.student_consents` (7 columns)
| Column | Type | Nullable | Default |
|---|---|---|---|
| `id` | `uuid` | NO | `gen_random_uuid()` |
| `user_id` | `uuid` | NO | — |
| `consent_type` | `text` | NO | — |
| `policy_version` | `text` | NO | — |
| `accepted` | `boolean` | NO | — |
| `accepted_at` | `timestamp with time zone` | NO | `now()` |
| `metadata` | `jsonb` | NO | `'{}'::jsonb` |

#### `public.admin_roles` (7 columns)
| Column | Type | Nullable | Default |
|---|---|---|---|
| `id` | `uuid` | NO | `gen_random_uuid()` |
| `slug` | `text` | NO | — |
| `name` | `text` | NO | — |
| `description` | `text` | YES | — |
| `permissions` | `ARRAY` | NO | `'{}'::text[]` |
| `created_at` | `timestamp with time zone` | NO | `now()` |
| `updated_at` | `timestamp with time zone` | NO | `now()` |

#### `public.admin_role_assignments` (5 columns)
| Column | Type | Nullable | Default |
|---|---|---|---|
| `id` | `uuid` | NO | `gen_random_uuid()` |
| `user_id` | `uuid` | NO | — |
| `role_id` | `uuid` | NO | — |
| `assigned_by` | `uuid` | YES | — |
| `assigned_at` | `timestamp with time zone` | NO | `now()` |

### B. Public Internship Catalogue & CMS

#### `public.internship_domains` (13 columns)
| Column | Type | Nullable | Default |
|---|---|---|---|
| `id` | `uuid` | NO | `gen_random_uuid()` |
| `display_number` | `text` | NO | — |
| `slug` | `text` | NO | — |
| `name` | `text` | NO | — |
| `category` | `text` | NO | — |
| `description` | `text` | NO | — |
| `focus_areas` | `ARRAY` | NO | `'{}'::text[]` |
| `icon_key` | `text` | NO | — |
| `icon_src` | `text` | YES | — |
| `is_active` | `boolean` | NO | `true` |
| `sort_order` | `smallint` | NO | `0` |
| `created_at` | `timestamp with time zone` | NO | `now()` |
| `updated_at` | `timestamp with time zone` | NO | `now()` |

#### `public.internship_tiers` (9 columns)
| Column | Type | Nullable | Default |
|---|---|---|---|
| `id` | `uuid` | NO | `gen_random_uuid()` |
| `tier_order` | `smallint` | NO | — |
| `slug` | `text` | NO | — |
| `name` | `text` | NO | — |
| `description` | `text` | NO | — |
| `concepts_combined` | `text` | NO | — |
| `exact_requirements_count` | `smallint` | NO | — |
| `created_at` | `timestamp with time zone` | NO | `now()` |
| `updated_at` | `timestamp with time zone` | NO | `now()` |

#### `public.internship_plans` (16 columns)
| Column | Type | Nullable | Default |
|---|---|---|---|
| `id` | `uuid` | NO | `gen_random_uuid()` |
| `slug` | `text` | NO | — |
| `days` | `smallint` | NO | — |
| `tier_id` | `uuid` | NO | — |
| `price_inr` | `integer` | NO | — |
| `currency` | `text` | NO | `'INR'::text` |
| `project_count` | `smallint` | NO | — |
| `pace_days` | `smallint` | NO | — |
| `grace_period_days` | `smallint` | NO | `3` |
| `theme_sequence` | `ARRAY` | NO | `'{}'::text[]` |
| `is_popular` | `boolean` | NO | `false` |
| `is_best_value` | `boolean` | NO | `false` |
| `is_active` | `boolean` | NO | `true` |
| `sort_order` | `smallint` | NO | `0` |
| `created_at` | `timestamp with time zone` | NO | `now()` |
| `updated_at` | `timestamp with time zone` | NO | `now()` |

#### `public.projects` (17 columns)
| Column | Type | Nullable | Default |
|---|---|---|---|
| `id` | `uuid` | NO | `gen_random_uuid()` |
| `code` | `text` | NO | — |
| `version` | `smallint` | NO | `1` |
| `domain_id` | `uuid` | NO | — |
| `tier_id` | `uuid` | NO | — |
| `theme_code` | `text` | NO | — |
| `title` | `text` | NO | — |
| `overview` | `text` | NO | — |
| `starter_repo_url` | `text` | YES | — |
| `core_stack` | `ARRAY` | NO | `'{}'::text[]` |
| `alternatives` | `ARRAY` | NO | `'{}'::text[]` |
| `deliverables` | `ARRAY` | NO | `'{}'::text[]` |
| `evaluation_criteria` | `jsonb` | NO | `'{}'::jsonb` |
| `metadata` | `jsonb` | NO | `'{}'::jsonb` |
| `is_active` | `boolean` | NO | `true` |
| `created_at` | `timestamp with time zone` | NO | `now()` |
| `updated_at` | `timestamp with time zone` | NO | `now()` |

#### `public.project_requirements` (9 columns)
| Column | Type | Nullable | Default |
|---|---|---|---|
| `id` | `uuid` | NO | `gen_random_uuid()` |
| `project_id` | `uuid` | NO | — |
| `req_code` | `text` | NO | — |
| `sort_order` | `smallint` | NO | — |
| `requirement_text` | `text` | NO | — |
| `evidence_hint` | `text` | NO | — |
| `evaluation_rule` | `jsonb` | NO | `'{}'::jsonb` |
| `is_mandatory` | `boolean` | NO | `true` |
| `created_at` | `timestamp with time zone` | NO | `now()` |

#### `public.plan_projects` (7 columns)
| Column | Type | Nullable | Default |
|---|---|---|---|
| `id` | `uuid` | NO | `gen_random_uuid()` |
| `domain_id` | `uuid` | NO | — |
| `plan_id` | `uuid` | NO | — |
| `project_id` | `uuid` | NO | — |
| `sequence_order` | `smallint` | NO | — |
| `is_active` | `boolean` | NO | `true` |
| `created_at` | `timestamp with time zone` | NO | `now()` |

#### `public.referral_codes` (11 columns)
| Column | Type | Nullable | Default |
|---|---|---|---|
| `id` | `uuid` | NO | `gen_random_uuid()` |
| `code` | `text` | NO | — |
| `label` | `text` | NO | — |
| `partner_type` | `text` | NO | `'partner'::text` |
| `is_active` | `boolean` | NO | `true` |
| `max_uses` | `integer` | YES | — |
| `used_count` | `integer` | NO | `0` |
| `expires_at` | `timestamp with time zone` | YES | — |
| `metadata` | `jsonb` | NO | `'{}'::jsonb` |
| `created_at` | `timestamp with time zone` | NO | `now()` |
| `updated_at` | `timestamp with time zone` | NO | `now()` |

#### `public.site_faqs` (10 columns)
| Column | Type | Nullable | Default |
|---|---|---|---|
| `id` | `uuid` | NO | `gen_random_uuid()` |
| `scope` | `text` | NO | `'home'::text` |
| `slug` | `text` | NO | — |
| `question` | `text` | NO | — |
| `plain_answer` | `text` | NO | — |
| `answer_parts` | `jsonb` | NO | `'[]'::jsonb` |
| `sort_order` | `smallint` | NO | `0` |
| `is_published` | `boolean` | NO | `true` |
| `created_at` | `timestamp with time zone` | NO | `now()` |
| `updated_at` | `timestamp with time zone` | NO | `now()` |

#### `public.site_content_blocks` (10 columns)
| Column | Type | Nullable | Default |
|---|---|---|---|
| `id` | `uuid` | NO | `gen_random_uuid()` |
| `page_key` | `text` | NO | — |
| `block_key` | `text` | NO | — |
| `title` | `text` | YES | — |
| `content` | `jsonb` | NO | `'{}'::jsonb` |
| `sort_order` | `smallint` | NO | `0` |
| `is_published` | `boolean` | NO | `true` |
| `updated_by` | `uuid` | YES | — |
| `created_at` | `timestamp with time zone` | NO | `now()` |
| `updated_at` | `timestamp with time zone` | NO | `now()` |

### C. Enrollments, Submissions & Evaluations

#### `public.enrollments` (25 columns)
| Column | Type | Nullable | Default |
|---|---|---|---|
| `id` | `uuid` | NO | `gen_random_uuid()` |
| `user_id` | `uuid` | NO | — |
| `domain_id` | `uuid` | NO | — |
| `plan_id` | `uuid` | NO | — |
| `referral_code_id` | `uuid` | YES | — |
| `reference_code` | `text` | NO | — |
| `offer_letter_ref` | `text` | NO | — |
| `idempotency_key` | `text` | NO | — |
| `price_inr_snapshot` | `integer` | NO | — |
| `duration_days_snapshot` | `smallint` | NO | — |
| `grace_period_days_snapshot` | `smallint` | NO | `3` |
| `enrolled_at` | `timestamp with time zone` | NO | `now()` |
| `confirmed_at` | `timestamp with time zone` | YES | — |
| `start_date` | `date` | NO | — |
| `end_date` | `date` | NO | — |
| `final_submission_date` | `date` | NO | — |
| `status` | `text` | NO | `'awaiting_confirmation'::text` |
| `all_projects_passed_at` | `timestamp with time zone` | YES | — |
| `completed_at` | `timestamp with time zone` | YES | — |
| `closed_at` | `timestamp with time zone` | YES | — |
| `close_reason` | `text` | YES | — |
| `consent_accepted_at` | `timestamp with time zone` | YES | — |
| `metadata` | `jsonb` | NO | `'{}'::jsonb` |
| `created_at` | `timestamp with time zone` | NO | `now()` |
| `updated_at` | `timestamp with time zone` | NO | `now()` |

#### `public.enrollment_projects` (10 columns)
| Column | Type | Nullable | Default |
|---|---|---|---|
| `id` | `uuid` | NO | `gen_random_uuid()` |
| `enrollment_id` | `uuid` | NO | — |
| `project_id` | `uuid` | NO | — |
| `sequence_order` | `smallint` | NO | — |
| `status` | `text` | NO | `'locked'::text` |
| `unlocked_at` | `timestamp with time zone` | YES | — |
| `passed_at` | `timestamp with time zone` | YES | — |
| `submission_deadline_date` | `date` | YES | — |
| `created_at` | `timestamp with time zone` | NO | `now()` |
| `updated_at` | `timestamp with time zone` | NO | `now()` |

#### `public.submissions` (16 columns)
| Column | Type | Nullable | Default |
|---|---|---|---|
| `id` | `uuid` | NO | `gen_random_uuid()` |
| `enrollment_project_id` | `uuid` | NO | — |
| `enrollment_id` | `uuid` | NO | — |
| `user_id` | `uuid` | NO | — |
| `attempt_number` | `integer` | NO | — |
| `repo_url` | `text` | NO | — |
| `commit_sha` | `text` | YES | — |
| `branch_name` | `text` | YES | — |
| `notes` | `text` | YES | — |
| `submitted_at` | `timestamp with time zone` | NO | `now()` |
| `submitted_at_ist` | `date` | NO | — |
| `deadline_date_snapshot` | `date` | NO | — |
| `in_time` | `boolean` | NO | — |
| `status` | `text` | NO | `'pending_evaluation'::text` |
| `created_at` | `timestamp with time zone` | NO | `now()` |
| `updated_at` | `timestamp with time zone` | NO | `now()` |

#### `public.evaluations` (20 columns)
| Column | Type | Nullable | Default |
|---|---|---|---|
| `id` | `uuid` | NO | `gen_random_uuid()` |
| `submission_id` | `uuid` | NO | — |
| `enrollment_project_id` | `uuid` | NO | — |
| `attempt_number` | `integer` | NO | — |
| `engine_version` | `text` | NO | — |
| `evaluation_mode` | `text` | NO | `'automated_static'::text` |
| `is_reevaluation` | `boolean` | NO | `false` |
| `replaces_evaluation_id` | `uuid` | YES | — |
| `reviewer_id` | `uuid` | YES | — |
| `status` | `text` | NO | `'queued'::text` |
| `verdict` | `text` | YES | — |
| `summary` | `text` | YES | — |
| `requirements_total` | `smallint` | NO | `0` |
| `requirements_met` | `smallint` | NO | `0` |
| `report_json` | `jsonb` | NO | `'{}'::jsonb` |
| `started_at` | `timestamp with time zone` | YES | — |
| `evaluated_at` | `timestamp with time zone` | YES | — |
| `evaluated_at_ist` | `date` | YES | — |
| `created_at` | `timestamp with time zone` | NO | `now()` |
| `updated_at` | `timestamp with time zone` | NO | `now()` |

#### `public.evaluation_requirement_results` (8 columns)
| Column | Type | Nullable | Default |
|---|---|---|---|
| `id` | `uuid` | NO | `gen_random_uuid()` |
| `evaluation_id` | `uuid` | NO | — |
| `project_requirement_id` | `uuid` | NO | — |
| `req_code` | `text` | NO | — |
| `met` | `boolean` | NO | — |
| `feedback` | `text` | NO | — |
| `evidence_refs` | `jsonb` | NO | `'[]'::jsonb` |
| `created_at` | `timestamp with time zone` | NO | `now()` |

### D. Payments, Webhooks, Refunds, Invoices & Certificates

#### `public.payments` (20 columns)
| Column | Type | Nullable | Default |
|---|---|---|---|
| `id` | `uuid` | NO | `gen_random_uuid()` |
| `enrollment_id` | `uuid` | NO | — |
| `user_id` | `uuid` | NO | — |
| `gateway` | `text` | NO | `'razorpay'::text` |
| `gateway_order_id` | `text` | YES | — |
| `gateway_payment_id` | `text` | YES | — |
| `gateway_signature_verified` | `boolean` | NO | `false` |
| `settlement_reference` | `text` | YES | — |
| `idempotency_key` | `text` | NO | — |
| `amount_inr` | `integer` | NO | — |
| `currency` | `text` | NO | `'INR'::text` |
| `status` | `text` | NO | `'created'::text` |
| `failure_reason` | `text` | YES | — |
| `receipt_number` | `text` | YES | — |
| `metadata` | `jsonb` | NO | `'{}'::jsonb` |
| `initiated_at` | `timestamp with time zone` | NO | `now()` |
| `paid_at` | `timestamp with time zone` | YES | — |
| `failed_at` | `timestamp with time zone` | YES | — |
| `created_at` | `timestamp with time zone` | NO | `now()` |
| `updated_at` | `timestamp with time zone` | NO | `now()` |

#### `public.payment_webhook_events` (10 columns)
| Column | Type | Nullable | Default |
|---|---|---|---|
| `id` | `uuid` | NO | `gen_random_uuid()` |
| `gateway` | `text` | NO | — |
| `event_id` | `text` | NO | — |
| `event_type` | `text` | NO | — |
| `payment_id` | `uuid` | YES | — |
| `signature_valid` | `boolean` | NO | — |
| `payload` | `jsonb` | NO | `'{}'::jsonb` |
| `processed_at` | `timestamp with time zone` | YES | — |
| `processing_error` | `text` | YES | — |
| `received_at` | `timestamp with time zone` | NO | `now()` |

#### `public.payment_refunds` (15 columns)
| Column | Type | Nullable | Default |
|---|---|---|---|
| `id` | `uuid` | NO | `gen_random_uuid()` |
| `payment_id` | `uuid` | NO | — |
| `requested_by` | `uuid` | YES | — |
| `processed_by` | `uuid` | YES | — |
| `gateway` | `text` | NO | — |
| `gateway_refund_id` | `text` | YES | — |
| `amount_inr` | `integer` | NO | — |
| `currency` | `text` | NO | `'INR'::text` |
| `reason` | `text` | NO | — |
| `status` | `text` | NO | `'requested'::text` |
| `admin_notes` | `text` | YES | — |
| `requested_at` | `timestamp with time zone` | NO | `now()` |
| `processed_at` | `timestamp with time zone` | YES | — |
| `created_at` | `timestamp with time zone` | NO | `now()` |
| `updated_at` | `timestamp with time zone` | NO | `now()` |

#### `public.payment_invoices` (14 columns)
| Column | Type | Nullable | Default |
|---|---|---|---|
| `id` | `uuid` | NO | `gen_random_uuid()` |
| `payment_id` | `uuid` | NO | — |
| `enrollment_id` | `uuid` | NO | — |
| `user_id` | `uuid` | NO | — |
| `invoice_number` | `text` | NO | — |
| `billed_name` | `text` | NO | — |
| `billed_email` | `text` | NO | — |
| `subtotal_inr` | `integer` | NO | — |
| `tax_inr` | `integer` | NO | `0` |
| `total_inr` | `integer` | NO | — |
| `currency` | `text` | NO | `'INR'::text` |
| `pdf_storage_path` | `text` | YES | — |
| `issued_at` | `timestamp with time zone` | NO | `now()` |
| `created_at` | `timestamp with time zone` | NO | `now()` |

#### `public.certificates` (22 columns)
| Column | Type | Nullable | Default |
|---|---|---|---|
| `id` | `uuid` | NO | `gen_random_uuid()` |
| `certificate_id` | `text` | NO | — |
| `enrollment_id` | `uuid` | NO | — |
| `user_id` | `uuid` | NO | — |
| `payment_id` | `uuid` | NO | — |
| `recipient_name` | `text` | NO | — |
| `domain_slug` | `text` | NO | — |
| `domain_name` | `text` | NO | — |
| `duration_days` | `smallint` | NO | — |
| `tier_name` | `text` | NO | — |
| `start_date` | `date` | NO | — |
| `end_date` | `date` | NO | — |
| `issue_date` | `date` | NO | — |
| `status` | `text` | NO | `'issued'::text` |
| `revoked_at` | `timestamp with time zone` | YES | — |
| `revoked_date` | `date` | YES | — |
| `revoked_reason` | `text` | YES | — |
| `revoked_by` | `uuid` | YES | — |
| `pdf_storage_path` | `text` | YES | — |
| `issued_by` | `uuid` | YES | — |
| `created_at` | `timestamp with time zone` | NO | `now()` |
| `updated_at` | `timestamp with time zone` | NO | `now()` |

#### `public.certificate_verifications` (6 columns)
| Column | Type | Nullable | Default |
|---|---|---|---|
| `id` | `uuid` | NO | `gen_random_uuid()` |
| `certificate_id` | `text` | NO | — |
| `certificate_record_id` | `uuid` | YES | — |
| `result_status` | `text` | NO | — |
| `verified_at` | `timestamp with time zone` | NO | `now()` |
| `metadata` | `jsonb` | NO | `'{}'::jsonb` |

### E. YAXORA Academy (LMS + Waitlist)

#### `public.academy_waitlist` (10 columns)
| Column | Type | Nullable | Default |
|---|---|---|---|
| `id` | `uuid` | NO | `gen_random_uuid()` |
| `name` | `text` | NO | — |
| `email` | `text` | NO | — |
| `student_category` | `text` | NO | — |
| `courses` | `ARRAY` | NO | — |
| `other_course` | `text` | YES | — |
| `price_opinion` | `text` | YES | — |
| `preferred_time` | `text` | YES | — |
| `goal` | `text` | YES | — |
| `created_at` | `timestamp with time zone` | NO | `now()` |

#### `public.academy_course_categories` (8 columns)
| Column | Type | Nullable | Default |
|---|---|---|---|
| `id` | `uuid` | NO | `gen_random_uuid()` |
| `slug` | `text` | NO | — |
| `name` | `text` | NO | — |
| `description` | `text` | YES | — |
| `sort_order` | `smallint` | NO | `0` |
| `is_active` | `boolean` | NO | `true` |
| `created_at` | `timestamp with time zone` | NO | `now()` |
| `updated_at` | `timestamp with time zone` | NO | `now()` |

#### `public.academy_courses` (15 columns)
| Column | Type | Nullable | Default |
|---|---|---|---|
| `id` | `uuid` | NO | `gen_random_uuid()` |
| `category_id` | `uuid` | YES | — |
| `slug` | `text` | NO | — |
| `title` | `text` | NO | — |
| `subtitle` | `text` | YES | — |
| `description` | `text` | NO | — |
| `duration_days` | `smallint` | NO | `45` |
| `price_inr` | `integer` | NO | `4999` |
| `currency` | `text` | NO | `'INR'::text` |
| `delivery_mode` | `text` | NO | `'live_batch'::text` |
| `status` | `text` | NO | `'coming_soon'::text` |
| `metadata` | `jsonb` | NO | `'{}'::jsonb` |
| `sort_order` | `smallint` | NO | `0` |
| `created_at` | `timestamp with time zone` | NO | `now()` |
| `updated_at` | `timestamp with time zone` | NO | `now()` |

#### `public.academy_modules` (8 columns)
| Column | Type | Nullable | Default |
|---|---|---|---|
| `id` | `uuid` | NO | `gen_random_uuid()` |
| `course_id` | `uuid` | NO | — |
| `title` | `text` | NO | — |
| `description` | `text` | YES | — |
| `sort_order` | `smallint` | NO | `1` |
| `is_published` | `boolean` | NO | `false` |
| `created_at` | `timestamp with time zone` | NO | `now()` |
| `updated_at` | `timestamp with time zone` | NO | `now()` |

#### `public.academy_lessons` (11 columns)
| Column | Type | Nullable | Default |
|---|---|---|---|
| `id` | `uuid` | NO | `gen_random_uuid()` |
| `module_id` | `uuid` | NO | — |
| `title` | `text` | NO | — |
| `summary` | `text` | YES | — |
| `lesson_type` | `text` | NO | `'live_session'::text` |
| `duration_minutes` | `smallint` | YES | — |
| `scheduled_at` | `timestamp with time zone` | YES | — |
| `sort_order` | `smallint` | NO | `1` |
| `is_published` | `boolean` | NO | `false` |
| `created_at` | `timestamp with time zone` | NO | `now()` |
| `updated_at` | `timestamp with time zone` | NO | `now()` |

#### `public.academy_resources` (7 columns)
| Column | Type | Nullable | Default |
|---|---|---|---|
| `id` | `uuid` | NO | `gen_random_uuid()` |
| `lesson_id` | `uuid` | NO | — |
| `title` | `text` | NO | — |
| `resource_type` | `text` | NO | `'link'::text` |
| `url` | `text` | NO | — |
| `sort_order` | `smallint` | NO | `1` |
| `created_at` | `timestamp with time zone` | NO | `now()` |

#### `public.academy_enrollments` (9 columns)
| Column | Type | Nullable | Default |
|---|---|---|---|
| `id` | `uuid` | NO | `gen_random_uuid()` |
| `user_id` | `uuid` | NO | — |
| `course_id` | `uuid` | NO | — |
| `batch_code` | `text` | YES | — |
| `status` | `text` | NO | `'enrolled'::text` |
| `enrolled_at` | `timestamp with time zone` | NO | `now()` |
| `completed_at` | `timestamp with time zone` | YES | — |
| `created_at` | `timestamp with time zone` | NO | `now()` |
| `updated_at` | `timestamp with time zone` | NO | `now()` |

#### `public.academy_lesson_progress` (6 columns)
| Column | Type | Nullable | Default |
|---|---|---|---|
| `id` | `uuid` | NO | `gen_random_uuid()` |
| `academy_enrollment_id` | `uuid` | NO | — |
| `lesson_id` | `uuid` | NO | — |
| `status` | `text` | NO | `'not_started'::text` |
| `completed_at` | `timestamp with time zone` | YES | — |
| `updated_at` | `timestamp with time zone` | NO | `now()` |

### F. Support, Contact, Notifications & Audit Logs

#### `public.support_tickets` (12 columns)
| Column | Type | Nullable | Default |
|---|---|---|---|
| `id` | `uuid` | NO | `gen_random_uuid()` |
| `ticket_number` | `text` | NO | — |
| `user_id` | `uuid` | NO | — |
| `enrollment_id` | `uuid` | YES | — |
| `category` | `text` | NO | `'general'::text` |
| `subject` | `text` | NO | — |
| `status` | `text` | NO | `'open'::text` |
| `priority` | `text` | NO | `'normal'::text` |
| `assigned_to` | `uuid` | YES | — |
| `resolved_at` | `timestamp with time zone` | YES | — |
| `created_at` | `timestamp with time zone` | NO | `now()` |
| `updated_at` | `timestamp with time zone` | NO | `now()` |

#### `public.support_ticket_messages` (7 columns)
| Column | Type | Nullable | Default |
|---|---|---|---|
| `id` | `uuid` | NO | `gen_random_uuid()` |
| `ticket_id` | `uuid` | NO | — |
| `sender_id` | `uuid` | NO | — |
| `sender_role` | `text` | NO | `'student'::text` |
| `body` | `text` | NO | — |
| `is_internal_note` | `boolean` | NO | `false` |
| `created_at` | `timestamp with time zone` | NO | `now()` |

#### `public.contact_messages` (9 columns)
| Column | Type | Nullable | Default |
|---|---|---|---|
| `id` | `uuid` | NO | `gen_random_uuid()` |
| `name` | `text` | NO | — |
| `email` | `text` | NO | — |
| `subject` | `text` | NO | — |
| `message` | `text` | NO | — |
| `status` | `text` | NO | `'new'::text` |
| `handled_by` | `uuid` | YES | — |
| `created_at` | `timestamp with time zone` | NO | `now()` |
| `updated_at` | `timestamp with time zone` | NO | `now()` |

#### `public.notifications` (8 columns)
| Column | Type | Nullable | Default |
|---|---|---|---|
| `id` | `uuid` | NO | `gen_random_uuid()` |
| `user_id` | `uuid` | NO | — |
| `type` | `text` | NO | — |
| `title` | `text` | NO | — |
| `body` | `text` | NO | — |
| `action_url` | `text` | YES | — |
| `read_at` | `timestamp with time zone` | YES | — |
| `created_at` | `timestamp with time zone` | NO | `now()` |

#### `public.email_logs` (11 columns)
| Column | Type | Nullable | Default |
|---|---|---|---|
| `id` | `uuid` | NO | `gen_random_uuid()` |
| `user_id` | `uuid` | YES | — |
| `recipient_email` | `text` | NO | — |
| `template_key` | `text` | NO | — |
| `provider` | `text` | YES | — |
| `provider_message_id` | `text` | YES | — |
| `status` | `text` | NO | `'queued'::text` |
| `error_message` | `text` | YES | — |
| `metadata` | `jsonb` | NO | `'{}'::jsonb` |
| `sent_at` | `timestamp with time zone` | YES | — |
| `created_at` | `timestamp with time zone` | NO | `now()` |

#### `public.student_activity_logs` (7 columns)
| Column | Type | Nullable | Default |
|---|---|---|---|
| `id` | `uuid` | NO | `gen_random_uuid()` |
| `user_id` | `uuid` | NO | — |
| `enrollment_id` | `uuid` | YES | — |
| `event_type` | `text` | NO | — |
| `summary` | `text` | NO | — |
| `metadata` | `jsonb` | NO | `'{}'::jsonb` |
| `created_at` | `timestamp with time zone` | NO | `now()` |

#### `public.admin_audit_logs` (9 columns)
| Column | Type | Nullable | Default |
|---|---|---|---|
| `id` | `uuid` | NO | `gen_random_uuid()` |
| `actor_id` | `uuid` | YES | — |
| `action` | `text` | NO | — |
| `entity_type` | `text` | NO | — |
| `entity_id` | `text` | YES | — |
| `before_state` | `jsonb` | YES | — |
| `after_state` | `jsonb` | YES | — |
| `metadata` | `jsonb` | NO | `'{}'::jsonb` |
| `created_at` | `timestamp with time zone` | NO | `now()` |

---

## 8. RLS Access Summary Across All 39 Tables

| Group | Tables | Anonymous (`anon`) | Student (`authenticated`) | Admin / `service_role` |
|---|---|---|---|---|
| **Public Catalogue & CMS** | `internship_domains`, `internship_tiers`, `internship_plans`, `projects`, `project_requirements`, `plan_projects`, `site_faqs`, `site_content_blocks` | `SELECT` active/published only | `SELECT` active/published only | Full CRUD |
| **Anonymous Forms** | `academy_waitlist`, `contact_messages` | `INSERT` only | `INSERT` only (admins can read/update `contact_messages`) | Full access |
| **Student Identity** | `profiles`, `student_consents` | None | Own row only (`role`/`account_status` escalation blocked by trigger) | Full access |
| **Referral Codes** | `referral_codes` | None | None (validated server-side via `POST /api/referrals/validate`) | Full access |
| **Internship Lifecycle** | `enrollments`, `enrollment_projects`, `submissions`, `evaluations`, `evaluation_requirement_results` | None | `SELECT` own records only | Full CRUD via server/`service_role`/admin |
| **Payments & Certs** | `payments`, `payment_refunds`, `payment_invoices`, `certificates` | None (certs verified ONLY via `verify_certificate()` RPC) | `SELECT` own records only | Full CRUD via server/`service_role`/admin |
| **Internal Logs & RBAC** | `payment_webhook_events`, `certificate_verifications`, `email_logs`, `admin_audit_logs`, `admin_roles`, `admin_role_assignments` | None | None | Admin read / `service_role` write |
| **Academy LMS** | `academy_course_categories`, `academy_courses`, `academy_modules`, `academy_lessons`, `academy_resources`, `academy_enrollments`, `academy_lesson_progress` | `SELECT` public categories, non-draft courses, published modules | `SELECT` enrolled lessons/resources; manage own progress | Full CRUD |
| **Support & Activity** | `support_tickets`, `support_ticket_messages`, `notifications`, `student_activity_logs` | None | Own tickets/replies (non-internal), read/mark own notifications, read own activity | Full access |

---

## 9. Pending Work & Recommendations Before Production

1. **Seed `site_faqs` & CMS blocks:** Import `src/content/faq.ts` and `src/content/howItWorks.ts` into `site_faqs` / `site_content_blocks`.
2. **Wire remaining frontend reads:** Move `internshipFields.ts`, `plans.ts`, `tiers.ts`, `faq.ts`, and `src/lib/dashboard/index.ts` to live Supabase queries.
3. **Implement remaining server endpoints:** Submission creation, Evaluation Engine V1.2 runner, Razorpay/Cashfree checkout + webhook verification, PDF certificate/invoice generation & Storage buckets.
4. **Region check:** `yaxora-development` is currently in `eu-west-2` (London). For production launch serving Indian students, consider creating the production project in **`ap-south-1` (Mumbai)** for lower latency.
5. **Auth Redirect URLs:** Ensure `http://localhost:3000/auth/callback` (and port `3001` if used in dev) plus production `https://yaxora.in/auth/callback` are added under Supabase **Authentication → URL Configuration**.
6. **End-to-end RLS & Auth testing:** Sign up a test student, test enrollment creation, double-enrollment prevention, privilege escalation blocking, and `verify_certificate()` RPC before launching.
