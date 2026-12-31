-- Migration: 0007_rls_and_security_policies.sql
-- Purpose:
--   Enable Row Level Security (RLS) on every public table introduced in 0002-0006.
--   Principle of least privilege:
--     - Public (anon/auth): read ONLY active catalogue, published CMS, published Academy courses,
--       and verify certificates ONLY through verify_certificate() RPC.
--     - Students: read ONLY their own records; NEVER mutate payments, evaluations, verdicts,
--       certificates, roles, or other students' data.
--     - Admins: managed via public.is_admin().
--     - Service role: handles payment webhooks, evaluation engine, certificate issuance & email logs.

-- 1. Enable RLS on all new tables
alter table public.admin_roles enable row level security;
alter table public.admin_role_assignments enable row level security;
alter table public.student_consents enable row level security;

alter table public.internship_domains enable row level security;
alter table public.internship_tiers enable row level security;
alter table public.internship_plans enable row level security;
alter table public.projects enable row level security;
alter table public.project_requirements enable row level security;
alter table public.plan_projects enable row level security;
alter table public.referral_codes enable row level security;
alter table public.site_faqs enable row level security;
alter table public.site_content_blocks enable row level security;

alter table public.enrollments enable row level security;
alter table public.enrollment_projects enable row level security;
alter table public.submissions enable row level security;
alter table public.evaluations enable row level security;
alter table public.evaluation_requirement_results enable row level security;

alter table public.payments enable row level security;
alter table public.payment_webhook_events enable row level security;
alter table public.payment_refunds enable row level security;
alter table public.payment_invoices enable row level security;
alter table public.certificates enable row level security;
alter table public.certificate_verifications enable row level security;

alter table public.academy_course_categories enable row level security;
alter table public.academy_courses enable row level security;
alter table public.academy_modules enable row level security;
alter table public.academy_lessons enable row level security;
alter table public.academy_resources enable row level security;
alter table public.academy_enrollments enable row level security;
alter table public.academy_lesson_progress enable row level security;

alter table public.support_tickets enable row level security;
alter table public.support_ticket_messages enable row level security;
alter table public.contact_messages enable row level security;
alter table public.notifications enable row level security;
alter table public.email_logs enable row level security;
alter table public.student_activity_logs enable row level security;
alter table public.admin_audit_logs enable row level security;

-- 2. Admin-only policies for profiles (additive to 0001_student_profiles.sql)
drop policy if exists "Admins can view all profiles" on public.profiles;
create policy "Admins can view all profiles"
  on public.profiles for select
  using (public.is_admin());

drop policy if exists "Admins can update profiles" on public.profiles;
create policy "Admins can update profiles"
  on public.profiles for update
  using (public.is_admin())
  with check (public.is_admin());

-- 3. Admin RBAC tables
drop policy if exists "Admins can manage admin roles" on public.admin_roles;
create policy "Admins can manage admin roles"
  on public.admin_roles for all
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "Admins can manage role assignments" on public.admin_role_assignments;
create policy "Admins can manage role assignments"
  on public.admin_role_assignments for all
  using (public.is_admin())
  with check (public.is_admin());

-- 4. Student consents (append-only for students; admins can read)
drop policy if exists "Users can view own consents" on public.student_consents;
create policy "Users can view own consents"
  on public.student_consents for select
  using (auth.uid() = user_id or public.is_admin());

drop policy if exists "Users can insert own consents" on public.student_consents;
create policy "Users can insert own consents"
  on public.student_consents for insert
  with check (auth.uid() = user_id);

-- 5. Public Catalogue & CMS (public SELECT active/published; admin ALL)
drop policy if exists "Public can read active domains" on public.internship_domains;
create policy "Public can read active domains"
  on public.internship_domains for select
  using (is_active = true or public.is_admin());

drop policy if exists "Admins manage domains" on public.internship_domains;
create policy "Admins manage domains"
  on public.internship_domains for all
  using (public.is_admin()) with check (public.is_admin());

drop policy if exists "Public can read tiers" on public.internship_tiers;
create policy "Public can read tiers"
  on public.internship_tiers for select
  using (true);

drop policy if exists "Admins manage tiers" on public.internship_tiers;
create policy "Admins manage tiers"
  on public.internship_tiers for all
  using (public.is_admin()) with check (public.is_admin());

drop policy if exists "Public can read active plans" on public.internship_plans;
create policy "Public can read active plans"
  on public.internship_plans for select
  using (is_active = true or public.is_admin());

drop policy if exists "Admins manage plans" on public.internship_plans;
create policy "Admins manage plans"
  on public.internship_plans for all
  using (public.is_admin()) with check (public.is_admin());

drop policy if exists "Public can read active projects" on public.projects;
create policy "Public can read active projects"
  on public.projects for select
  using (is_active = true or public.is_admin());

drop policy if exists "Admins manage projects" on public.projects;
create policy "Admins manage projects"
  on public.projects for all
  using (public.is_admin()) with check (public.is_admin());

drop policy if exists "Public can read project requirements" on public.project_requirements;
create policy "Public can read project requirements"
  on public.project_requirements for select
  using (
    exists (
      select 1 from public.projects p
      where p.id = project_id and (p.is_active = true or public.is_admin())
    )
  );

drop policy if exists "Admins manage project requirements" on public.project_requirements;
create policy "Admins manage project requirements"
  on public.project_requirements for all
  using (public.is_admin()) with check (public.is_admin());

drop policy if exists "Public can read active plan projects" on public.plan_projects;
create policy "Public can read active plan projects"
  on public.plan_projects for select
  using (is_active = true or public.is_admin());

drop policy if exists "Admins manage plan projects" on public.plan_projects;
create policy "Admins manage plan projects"
  on public.plan_projects for all
  using (public.is_admin()) with check (public.is_admin());

-- Referral codes: server-side validation / admin only (do not expose full code list publicly)
drop policy if exists "Admins manage referral codes" on public.referral_codes;
create policy "Admins manage referral codes"
  on public.referral_codes for all
  using (public.is_admin()) with check (public.is_admin());

drop policy if exists "Public can read published faqs" on public.site_faqs;
create policy "Public can read published faqs"
  on public.site_faqs for select
  using (is_published = true or public.is_admin());

drop policy if exists "Admins manage faqs" on public.site_faqs;
create policy "Admins manage faqs"
  on public.site_faqs for all
  using (public.is_admin()) with check (public.is_admin());

drop policy if exists "Public can read published content blocks" on public.site_content_blocks;
create policy "Public can read published content blocks"
  on public.site_content_blocks for select
  using (is_published = true or public.is_admin());

drop policy if exists "Admins manage content blocks" on public.site_content_blocks;
create policy "Admins manage content blocks"
  on public.site_content_blocks for all
  using (public.is_admin()) with check (public.is_admin());

-- 6. Enrollments, Enrollment Projects, Submissions & Evaluations
drop policy if exists "Students read own enrollments" on public.enrollments;
create policy "Students read own enrollments"
  on public.enrollments for select
  using (auth.uid() = user_id or public.is_admin());

drop policy if exists "Admins manage enrollments" on public.enrollments;
create policy "Admins manage enrollments"
  on public.enrollments for all
  using (public.is_admin()) with check (public.is_admin());

drop policy if exists "Students read own enrollment projects" on public.enrollment_projects;
create policy "Students read own enrollment projects"
  on public.enrollment_projects for select
  using (
    public.is_admin()
    or exists (
      select 1 from public.enrollments e
      where e.id = enrollment_id and e.user_id = auth.uid()
    )
  );

drop policy if exists "Admins manage enrollment projects" on public.enrollment_projects;
create policy "Admins manage enrollment projects"
  on public.enrollment_projects for all
  using (public.is_admin()) with check (public.is_admin());

drop policy if exists "Students read own submissions" on public.submissions;
create policy "Students read own submissions"
  on public.submissions for select
  using (auth.uid() = user_id or public.is_admin());

drop policy if exists "Admins manage submissions" on public.submissions;
create policy "Admins manage submissions"
  on public.submissions for all
  using (public.is_admin()) with check (public.is_admin());

-- Students can read ONLY evaluations belonging to their own submissions. NEVER insert/update.
drop policy if exists "Students read own evaluations" on public.evaluations;
create policy "Students read own evaluations"
  on public.evaluations for select
  using (
    public.is_admin()
    or exists (
      select 1 from public.submissions s
      where s.id = submission_id and s.user_id = auth.uid()
    )
  );

drop policy if exists "Admins manage evaluations" on public.evaluations;
create policy "Admins manage evaluations"
  on public.evaluations for all
  using (public.is_admin()) with check (public.is_admin());

drop policy if exists "Students read own evaluation req results" on public.evaluation_requirement_results;
create policy "Students read own evaluation req results"
  on public.evaluation_requirement_results for select
  using (
    public.is_admin()
    or exists (
      select 1 from public.evaluations ev
      join public.submissions s on s.id = ev.submission_id
      where ev.id = evaluation_id and s.user_id = auth.uid()
    )
  );

drop policy if exists "Admins manage evaluation req results" on public.evaluation_requirement_results;
create policy "Admins manage evaluation req results"
  on public.evaluation_requirement_results for all
  using (public.is_admin()) with check (public.is_admin());

-- 7. Payments, Webhooks, Refunds & Invoices
-- Students can ONLY read their own payment/invoice/refund records.
-- Creation & confirmation happen strictly via trusted server-side service_role routes/webhooks.
drop policy if exists "Students read own payments" on public.payments;
create policy "Students read own payments"
  on public.payments for select
  using (auth.uid() = user_id or public.is_admin());

drop policy if exists "Admins manage payments" on public.payments;
create policy "Admins manage payments"
  on public.payments for all
  using (public.is_admin()) with check (public.is_admin());

-- Webhooks: admin read only (writes via service_role)
drop policy if exists "Admins view webhook events" on public.payment_webhook_events;
create policy "Admins view webhook events"
  on public.payment_webhook_events for select
  using (public.is_admin());

drop policy if exists "Students read own refunds" on public.payment_refunds;
create policy "Students read own refunds"
  on public.payment_refunds for select
  using (
    public.is_admin()
    or exists (
      select 1 from public.payments p
      where p.id = payment_id and p.user_id = auth.uid()
    )
  );

drop policy if exists "Admins manage refunds" on public.payment_refunds;
create policy "Admins manage refunds"
  on public.payment_refunds for all
  using (public.is_admin()) with check (public.is_admin());

drop policy if exists "Students read own invoices" on public.payment_invoices;
create policy "Students read own invoices"
  on public.payment_invoices for select
  using (auth.uid() = user_id or public.is_admin());

drop policy if exists "Admins manage invoices" on public.payment_invoices;
create policy "Admins manage invoices"
  on public.payment_invoices for all
  using (public.is_admin()) with check (public.is_admin());

-- 8. Certificates & Verification
-- Students can ONLY read their own certificate rows; public verification uses verify_certificate() RPC.
drop policy if exists "Students read own certificates" on public.certificates;
create policy "Students read own certificates"
  on public.certificates for select
  using (auth.uid() = user_id or public.is_admin());

drop policy if exists "Admins manage certificates" on public.certificates;
create policy "Admins manage certificates"
  on public.certificates for all
  using (public.is_admin()) with check (public.is_admin());

drop policy if exists "Admins read verification logs" on public.certificate_verifications;
create policy "Admins read verification logs"
  on public.certificate_verifications for select
  using (public.is_admin());

-- Allow anon & authenticated to call the safe public verification RPC
revoke all on function public.verify_certificate(text) from public;
grant execute on function public.verify_certificate(text) to anon, authenticated;

-- 9. Academy
drop policy if exists "Public can read academy categories" on public.academy_course_categories;
create policy "Public can read academy categories"
  on public.academy_course_categories for select
  using (is_active = true or public.is_admin());

drop policy if exists "Admins manage academy categories" on public.academy_course_categories;
create policy "Admins manage academy categories"
  on public.academy_course_categories for all
  using (public.is_admin()) with check (public.is_admin());

drop policy if exists "Public can read non-draft academy courses" on public.academy_courses;
create policy "Public can read non-draft academy courses"
  on public.academy_courses for select
  using (status in ('coming_soon', 'open') or public.is_admin());

drop policy if exists "Admins manage academy courses" on public.academy_courses;
create policy "Admins manage academy courses"
  on public.academy_courses for all
  using (public.is_admin()) with check (public.is_admin());

drop policy if exists "Users read published academy modules" on public.academy_modules;
create policy "Users read published academy modules"
  on public.academy_modules for select
  using (is_published = true or public.is_admin());

drop policy if exists "Admins manage academy modules" on public.academy_modules;
create policy "Admins manage academy modules"
  on public.academy_modules for all
  using (public.is_admin()) with check (public.is_admin());

drop policy if exists "Enrolled users read published lessons" on public.academy_lessons;
create policy "Enrolled users read published lessons"
  on public.academy_lessons for select
  using (
    public.is_admin()
    or (
      is_published = true
      and exists (
        select 1 from public.academy_modules m
        join public.academy_enrollments ae on ae.course_id = m.course_id
        where m.id = module_id
          and ae.user_id = auth.uid()
          and ae.status in ('enrolled', 'completed')
      )
    )
  );

drop policy if exists "Admins manage academy lessons" on public.academy_lessons;
create policy "Admins manage academy lessons"
  on public.academy_lessons for all
  using (public.is_admin()) with check (public.is_admin());

drop policy if exists "Enrolled users read lesson resources" on public.academy_resources;
create policy "Enrolled users read lesson resources"
  on public.academy_resources for select
  using (
    public.is_admin()
    or exists (
      select 1 from public.academy_lessons l
      join public.academy_modules m on m.id = l.module_id
      join public.academy_enrollments ae on ae.course_id = m.course_id
      where l.id = lesson_id
        and ae.user_id = auth.uid()
        and ae.status in ('enrolled', 'completed')
    )
  );

drop policy if exists "Admins manage academy resources" on public.academy_resources;
create policy "Admins manage academy resources"
  on public.academy_resources for all
  using (public.is_admin()) with check (public.is_admin());

drop policy if exists "Users read own academy enrollments" on public.academy_enrollments;
create policy "Users read own academy enrollments"
  on public.academy_enrollments for select
  using (auth.uid() = user_id or public.is_admin());

drop policy if exists "Admins manage academy enrollments" on public.academy_enrollments;
create policy "Admins manage academy enrollments"
  on public.academy_enrollments for all
  using (public.is_admin()) with check (public.is_admin());

drop policy if exists "Users manage own academy progress" on public.academy_lesson_progress;
create policy "Users manage own academy progress"
  on public.academy_lesson_progress for all
  using (
    public.is_admin()
    or exists (
      select 1 from public.academy_enrollments ae
      where ae.id = academy_enrollment_id and ae.user_id = auth.uid()
    )
  )
  with check (
    public.is_admin()
    or exists (
      select 1 from public.academy_enrollments ae
      where ae.id = academy_enrollment_id and ae.user_id = auth.uid()
    )
  );

-- 10. Support, Contact, Notifications & Audit Logs
drop policy if exists "Users read own support tickets" on public.support_tickets;
create policy "Users read own support tickets"
  on public.support_tickets for select
  using (auth.uid() = user_id or public.is_admin());

drop policy if exists "Users create own support tickets" on public.support_tickets;
create policy "Users create own support tickets"
  on public.support_tickets for insert
  with check (auth.uid() = user_id);

drop policy if exists "Admins manage support tickets" on public.support_tickets;
create policy "Admins manage support tickets"
  on public.support_tickets for all
  using (public.is_admin()) with check (public.is_admin());

drop policy if exists "Users read own non-internal ticket messages" on public.support_ticket_messages;
create policy "Users read own non-internal ticket messages"
  on public.support_ticket_messages for select
  using (
    public.is_admin()
    or (
      is_internal_note = false
      and exists (
        select 1 from public.support_tickets t
        where t.id = ticket_id and t.user_id = auth.uid()
      )
    )
  );

drop policy if exists "Users post own ticket replies" on public.support_ticket_messages;
create policy "Users post own ticket replies"
  on public.support_ticket_messages for insert
  with check (
    sender_id = auth.uid()
    and sender_role = 'student'
    and is_internal_note = false
    and exists (
      select 1 from public.support_tickets t
      where t.id = ticket_id and t.user_id = auth.uid()
    )
  );

drop policy if exists "Admins manage ticket messages" on public.support_ticket_messages;
create policy "Admins manage ticket messages"
  on public.support_ticket_messages for all
  using (public.is_admin()) with check (public.is_admin());

-- Contact form: anonymous INSERT only; admin read/update
revoke all on table public.contact_messages from anon, authenticated;
grant insert on table public.contact_messages to anon, authenticated;
grant select, update, delete on table public.contact_messages to authenticated;

drop policy if exists "Allow anonymous contact inserts" on public.contact_messages;
create policy "Allow anonymous contact inserts"
  on public.contact_messages for insert
  to anon, authenticated
  with check (true);

drop policy if exists "Admins manage contact messages" on public.contact_messages;
create policy "Admins manage contact messages"
  on public.contact_messages for select
  using (public.is_admin());

drop policy if exists "Admins update contact messages" on public.contact_messages;
create policy "Admins update contact messages"
  on public.contact_messages for update
  using (public.is_admin()) with check (public.is_admin());

-- Notifications
drop policy if exists "Users read own notifications" on public.notifications;
create policy "Users read own notifications"
  on public.notifications for select
  using (auth.uid() = user_id or public.is_admin());

drop policy if exists "Users mark own notifications read" on public.notifications;
create policy "Users mark own notifications read"
  on public.notifications for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- Email logs: admin read only
drop policy if exists "Admins read email logs" on public.email_logs;
create policy "Admins read email logs"
  on public.email_logs for select
  using (public.is_admin());

-- Student activity logs
drop policy if exists "Users read own activity logs" on public.student_activity_logs;
create policy "Users read own activity logs"
  on public.student_activity_logs for select
  using (auth.uid() = user_id or public.is_admin());

-- Admin audit logs: admin read only (writes via service_role/triggers)
drop policy if exists "Admins read audit logs" on public.admin_audit_logs;
create policy "Admins read audit logs"
  on public.admin_audit_logs for select
  using (public.is_admin());
