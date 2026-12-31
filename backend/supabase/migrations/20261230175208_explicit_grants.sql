-- Migration: 0008_explicit_grants.sql
-- Purpose:
--   Supabase Postgres 17 hardened defaults omit explicit DML grants on new public tables.
--   Grant least-privilege table & sequence privileges to service_role, authenticated, and anon.
--   All row-level access remains strictly enforced by RLS policies in 0007_rls_and_security_policies.sql.

grant usage on schema public to anon, authenticated, service_role;

-- Trusted backend / service_role needs full access for webhooks, evaluations, certificate issuance & seeding
grant all privileges on all tables in schema public to service_role;
grant all privileges on all sequences in schema public to service_role;

-- Anonymous users: public catalogue & published CMS read only
grant select on table
  public.internship_domains,
  public.internship_tiers,
  public.internship_plans,
  public.projects,
  public.project_requirements,
  public.plan_projects,
  public.site_faqs,
  public.site_content_blocks,
  public.academy_course_categories,
  public.academy_courses,
  public.academy_modules
to anon;

-- Anonymous users: insert-only forms
grant insert on table
  public.academy_waitlist,
  public.contact_messages
to anon;

-- Authenticated users: least-privilege DML (RLS enforces row ownership & admin checks)
grant select, insert, update on table public.profiles to authenticated;
grant select, insert on table public.student_consents to authenticated;

grant select, insert, update, delete on table
  public.admin_roles,
  public.admin_role_assignments,
  public.internship_domains,
  public.internship_tiers,
  public.internship_plans,
  public.projects,
  public.project_requirements,
  public.plan_projects,
  public.referral_codes,
  public.site_faqs,
  public.site_content_blocks,
  public.enrollments,
  public.enrollment_projects,
  public.submissions,
  public.evaluations,
  public.evaluation_requirement_results,
  public.payments,
  public.payment_refunds,
  public.payment_invoices,
  public.certificates,
  public.academy_course_categories,
  public.academy_courses,
  public.academy_modules,
  public.academy_lessons,
  public.academy_resources,
  public.academy_enrollments,
  public.academy_lesson_progress,
  public.support_tickets,
  public.support_ticket_messages,
  public.contact_messages,
  public.notifications
to authenticated;

-- Admin-readable logs (students have no write access; RLS restricts SELECT)
grant select on table
  public.payment_webhook_events,
  public.certificate_verifications,
  public.email_logs,
  public.student_activity_logs,
  public.admin_audit_logs
to authenticated;

-- Keep waitlist anonymous-insert only
grant insert on table public.academy_waitlist to authenticated;
