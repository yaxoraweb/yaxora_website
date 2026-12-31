# YAXORA — Database Architecture & Entity Reference

> **Status:** Implemented locally as SQL migrations & deterministic seed files. Ready for schema review before applying to the hosted Supabase project.

## 1. Migration Order

Run these in **exact** numeric order (existing files preserved unchanged):

1. `supabase/migrations/0001_student_profiles.sql` *(existing)* — `profiles` + signup trigger
2. `supabase/migrations/001_academy_waitlist.sql` *(existing)* — `academy_waitlist` (anonymous insert only)
3. `supabase/migrations/0002_extensions_and_core_auth.sql` — `pgcrypto`, `set_updated_at()`, profile extensions, `admin_roles`, `admin_role_assignments`, `is_admin()`, `has_admin_permission()`, **role-escalation fix trigger**, `student_consents`
4. `supabase/migrations/0003_catalogue_and_cms.sql` — `internship_domains`, `internship_tiers`, `internship_plans`, `projects`, `project_requirements`, `plan_projects`, `referral_codes`, `site_faqs`, `site_content_blocks`
5. `supabase/migrations/0004_enrollments_submissions_evaluations.sql` — `enrollments` (1 active slot partial unique index), `enrollment_projects`, `submissions`, `evaluations`, `evaluation_requirement_results`
6. `supabase/migrations/0005_payments_and_certificates.sql` — `payments`, `payment_webhook_events`, `payment_refunds`, `payment_invoices`, `certificates`, `certificate_verifications`, `verify_certificate()` public RPC
7. `supabase/migrations/0006_academy_admin_support.sql` — Academy LMS tables, `support_tickets`, `support_ticket_messages`, `contact_messages`, `notifications`, `email_logs`, `student_activity_logs`, `admin_audit_logs`
8. `supabase/migrations/0007_rls_and_security_policies.sql` — RLS enabled + least-privilege policies for every new table

Seed files (run after migrations):
1. `supabase/seed/0001_catalogue_and_cms.sql` — 4 admin roles, 8 domains, 6 tiers (exact req counts `4..9`), 6 plans (`₹199..₹1,999`), Academy announcement block
2. `supabase/seed/0002_projects_and_plan_mappings.sql` — generated from `src/lib/dashboard/project-catalog.ts` (all 160 verified projects + requirements + plan mappings)

Regenerate seeds anytime with:
```bash
node supabase/seed/generate_seed.mjs
```

## 2. Core Business Rules Enforced in Postgres

- **No role escalation:** `trg_profiles_prevent_escalation` blocks non-admin / non-service-role users from changing `role`, `account_status`, `deleted_at`, or `id`.
- **Exact tier requirement counts:** `internship_tiers_req_count_check` enforces `exact_requirements_count = tier_order + 3` (`4, 5, 6, 7, 8, 9`).
- **One active internship per student:** `idx_enrollments_one_active_per_user` unique partial index on `enrollments(user_id)` while `status in ('awaiting_confirmation', 'active', 'grace_period')`.
- **Sequential projects & 3-day grace:** `enrollment_projects` tracks `sequence_order` (`1..6`) and `status`; `enrollments` stores `start_date`, `end_date`, `final_submission_date`, and `grace_period_days_snapshot`.
- **Payment safety:** `payments` stores no card/UPI/banking credentials; `idx_payments_one_paid_per_enrollment` prevents double-paid records; `payment_webhook_events` deduplicates by `(gateway, event_id)`; all payment mutations are server-side only.
- **Public certificate verification privacy:** `verify_certificate(text)` SECURITY DEFINER RPC returns **only** public certificate fields and logs lookups in `certificate_verifications`. No student email, phone, or `user_id` is exposed.
- **Historical snapshots:** `enrollments` snapshots `price_inr_snapshot` / `duration_days_snapshot`; `certificates` snapshots `recipient_name` / `domain_name` / dates.

## 3. Entity Relationships

```mermaid
erDiagram
  PROFILES ||--o{ STUDENT_CONSENTS : accepts
  PROFILES ||--o{ ADMIN_ROLE_ASSIGNMENTS : has
  ADMIN_ROLES ||--o{ ADMIN_ROLE_ASSIGNMENTS : grants

  INTERNSHIP_DOMAINS ||--o{ PROJECTS : owns
  INTERNSHIP_TIERS ||--o{ PROJECTS : classifies
  INTERNSHIP_TIERS ||--o{ INTERNSHIP_PLANS : sets_level
  PROJECTS ||--o{ PROJECT_REQUIREMENTS : defines
  INTERNSHIP_DOMAINS ||--o{ PLAN_PROJECTS : maps
  INTERNSHIP_PLANS ||--o{ PLAN_PROJECTS : includes
  PROJECTS ||--o{ PLAN_PROJECTS : assigned_to

  PROFILES ||--o{ ENROLLMENTS : enrolls
  INTERNSHIP_DOMAINS ||--o{ ENROLLMENTS : for_domain
  INTERNSHIP_PLANS ||--o{ ENROLLMENTS : with_plan
  REFERRAL_CODES ||--o{ ENROLLMENTS : applied_to

  ENROLLMENTS ||--o{ ENROLLMENT_PROJECTS : contains
  PROJECTS ||--o{ ENROLLMENT_PROJECTS : template
  ENROLLMENT_PROJECTS ||--o{ SUBMISSIONS : receives
  SUBMISSIONS ||--o{ EVALUATIONS : evaluated_by
  EVALUATIONS ||--o{ EVALUATION_REQUIREMENT_RESULTS : details
  PROJECT_REQUIREMENTS ||--o{ EVALUATION_REQUIREMENT_RESULTS : checked_against

  ENROLLMENTS ||--o{ PAYMENTS : paid_via
  PAYMENTS ||--o{ PAYMENT_WEBHOOK_EVENTS : events
  PAYMENTS ||--o{ PAYMENT_REFUNDS : refunds
  PAYMENTS ||--|| PAYMENT_INVOICES : invoiced_as

  ENROLLMENTS ||--o| CERTIFICATES : issues
  CERTIFICATES ||--o{ CERTIFICATE_VERIFICATIONS : logged_as
```

## 4. Next Steps: Frontend Integration Map

Replace these stubs **after** applying and testing the migrations in Supabase:

| Frontend File | Database Target |
|---|---|
| `src/lib/enrollment.ts` | Server Action / API route creating `enrollments` + `enrollment_projects` |
| `src/lib/referral.ts` | Server-side query against `referral_codes` |
| `src/lib/contact.ts` | Insert into `contact_messages` |
| `src/lib/certificates.ts` | Call `supabase.rpc("verify_certificate", { p_certificate_id })` |
| `src/lib/dashboard/index.ts` | Query `enrollments`, `enrollment_projects`, `submissions`, `evaluations`, `payments`, `certificates` |
| `src/content/plans.ts`, `internshipFields.ts`, `tiers.ts`, `faq.ts` | Read from `internship_plans`, `internship_domains`, `internship_tiers`, `site_faqs` |
