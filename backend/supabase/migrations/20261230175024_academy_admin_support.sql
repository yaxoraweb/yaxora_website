-- Migration: 0006_academy_admin_support.sql
-- Purpose:
--   - Future YAXORA Academy LMS tables (existing 001_academy_waitlist.sql is preserved intact)
--   - Support tickets & messages
--   - Homepage contact form submissions
--   - Notifications, email delivery tracking, student activity logs, admin audit logs

-- Academy Categories & Courses
create table if not exists public.academy_course_categories (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null unique,
  description text,
  sort_order smallint not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

drop trigger if exists trg_academy_categories_updated_at on public.academy_course_categories;
create trigger trg_academy_categories_updated_at
  before update on public.academy_course_categories
  for each row execute function public.set_updated_at();

create table if not exists public.academy_courses (
  id uuid primary key default gen_random_uuid(),
  category_id uuid references public.academy_course_categories (id) on delete set null,
  slug text not null unique,
  title text not null,
  subtitle text,
  description text not null,
  duration_days smallint not null default 45,
  price_inr integer not null default 4999,
  currency text not null default 'INR',
  delivery_mode text not null default 'live_batch',
  status text not null default 'coming_soon',
  metadata jsonb not null default '{}'::jsonb,
  sort_order smallint not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),

  constraint academy_courses_duration_check check (duration_days > 0),
  constraint academy_courses_price_check check (price_inr >= 0),
  constraint academy_courses_currency_check check (currency = 'INR'),
  constraint academy_courses_delivery_check check (delivery_mode in ('live_batch', 'workshop', 'cohort')),
  constraint academy_courses_status_check check (status in ('draft', 'coming_soon', 'open', 'archived'))
);

drop trigger if exists trg_academy_courses_updated_at on public.academy_courses;
create trigger trg_academy_courses_updated_at
  before update on public.academy_courses
  for each row execute function public.set_updated_at();

create table if not exists public.academy_modules (
  id uuid primary key default gen_random_uuid(),
  course_id uuid not null references public.academy_courses (id) on delete cascade,
  title text not null,
  description text,
  sort_order smallint not null default 1,
  is_published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),

  constraint academy_modules_unique_order unique (course_id, sort_order)
);

drop trigger if exists trg_academy_modules_updated_at on public.academy_modules;
create trigger trg_academy_modules_updated_at
  before update on public.academy_modules
  for each row execute function public.set_updated_at();

create table if not exists public.academy_lessons (
  id uuid primary key default gen_random_uuid(),
  module_id uuid not null references public.academy_modules (id) on delete cascade,
  title text not null,
  summary text,
  lesson_type text not null default 'live_session',
  duration_minutes smallint,
  scheduled_at timestamptz,
  sort_order smallint not null default 1,
  is_published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),

  constraint academy_lessons_unique_order unique (module_id, sort_order),
  constraint academy_lessons_type_check check (
    lesson_type in ('live_session', 'reading', 'assignment', 'workshop', 'resource')
  )
);

drop trigger if exists trg_academy_lessons_updated_at on public.academy_lessons;
create trigger trg_academy_lessons_updated_at
  before update on public.academy_lessons
  for each row execute function public.set_updated_at();

create table if not exists public.academy_resources (
  id uuid primary key default gen_random_uuid(),
  lesson_id uuid not null references public.academy_lessons (id) on delete cascade,
  title text not null,
  resource_type text not null default 'link',
  url text not null,
  sort_order smallint not null default 1,
  created_at timestamptz not null default now(),

  constraint academy_resources_type_check check (
    resource_type in ('link', 'pdf', 'repo', 'slide', 'dataset', 'other')
  )
);

create table if not exists public.academy_enrollments (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles (id) on delete restrict,
  course_id uuid not null references public.academy_courses (id) on delete restrict,
  batch_code text,
  status text not null default 'enrolled',
  enrolled_at timestamptz not null default now(),
  completed_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),

  constraint academy_enrollments_unique unique (user_id, course_id),
  constraint academy_enrollments_status_check check (
    status in ('pending_payment', 'enrolled', 'completed', 'cancelled', 'refunded')
  )
);

drop trigger if exists trg_academy_enrollments_updated_at on public.academy_enrollments;
create trigger trg_academy_enrollments_updated_at
  before update on public.academy_enrollments
  for each row execute function public.set_updated_at();

create table if not exists public.academy_lesson_progress (
  id uuid primary key default gen_random_uuid(),
  academy_enrollment_id uuid not null references public.academy_enrollments (id) on delete cascade,
  lesson_id uuid not null references public.academy_lessons (id) on delete cascade,
  status text not null default 'not_started',
  completed_at timestamptz,
  updated_at timestamptz not null default now(),

  constraint academy_lesson_progress_unique unique (academy_enrollment_id, lesson_id),
  constraint academy_lesson_progress_status_check check (
    status in ('not_started', 'in_progress', 'completed')
  )
);

-- Support Tickets & Messages
create table if not exists public.support_tickets (
  id uuid primary key default gen_random_uuid(),
  ticket_number text not null unique,
  user_id uuid not null references public.profiles (id) on delete restrict,
  enrollment_id uuid references public.enrollments (id) on delete set null,
  category text not null default 'general',
  subject text not null,
  status text not null default 'open',
  priority text not null default 'normal',
  assigned_to uuid references public.profiles (id) on delete set null,
  resolved_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),

  constraint support_tickets_category_check check (
    category in ('general', 'enrollment', 'submission', 'evaluation', 'payment', 'certificate', 'technical')
  ),
  constraint support_tickets_status_check check (
    status in ('open', 'in_progress', 'waiting_on_student', 'resolved', 'closed')
  ),
  constraint support_tickets_priority_check check (
    priority in ('low', 'normal', 'high', 'urgent')
  )
);

create index if not exists idx_support_tickets_user
  on public.support_tickets (user_id, created_at desc);

create index if not exists idx_support_tickets_status
  on public.support_tickets (status, priority);

drop trigger if exists trg_support_tickets_updated_at on public.support_tickets;
create trigger trg_support_tickets_updated_at
  before update on public.support_tickets
  for each row execute function public.set_updated_at();

create table if not exists public.support_ticket_messages (
  id uuid primary key default gen_random_uuid(),
  ticket_id uuid not null references public.support_tickets (id) on delete cascade,
  sender_id uuid not null references public.profiles (id) on delete restrict,
  sender_role text not null default 'student',
  body text not null,
  is_internal_note boolean not null default false,
  created_at timestamptz not null default now(),

  constraint support_ticket_messages_role_check check (sender_role in ('student', 'admin')),
  constraint support_ticket_messages_body_len check (char_length(btrim(body)) between 1 and 5000)
);

create index if not exists idx_support_messages_ticket
  on public.support_ticket_messages (ticket_id, created_at asc);

-- Public homepage contact form messages (anonymous insert only)
create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  subject text not null,
  message text not null,
  status text not null default 'new',
  handled_by uuid references public.profiles (id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),

  constraint contact_messages_name_len check (char_length(btrim(name)) between 2 and 120),
  constraint contact_messages_email_lower check (email = lower(email)),
  constraint contact_messages_email_len check (char_length(email) between 5 and 254),
  constraint contact_messages_subject_len check (char_length(btrim(subject)) between 2 and 200),
  constraint contact_messages_body_len check (char_length(btrim(message)) between 5 and 5000),
  constraint contact_messages_status_check check (status in ('new', 'read', 'replied', 'archived'))
);

drop trigger if exists trg_contact_messages_updated_at on public.contact_messages;
create trigger trg_contact_messages_updated_at
  before update on public.contact_messages
  for each row execute function public.set_updated_at();

-- In-app notifications
create table if not exists public.notifications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles (id) on delete cascade,
  type text not null,
  title text not null,
  body text not null,
  action_url text,
  read_at timestamptz,
  created_at timestamptz not null default now()
);

create index if not exists idx_notifications_user_unread
  on public.notifications (user_id, created_at desc)
  where read_at is null;

-- Email delivery tracking (server/admin only)
create table if not exists public.email_logs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.profiles (id) on delete set null,
  recipient_email text not null,
  template_key text not null,
  provider text,
  provider_message_id text,
  status text not null default 'queued',
  error_message text,
  metadata jsonb not null default '{}'::jsonb,
  sent_at timestamptz,
  created_at timestamptz not null default now(),

  constraint email_logs_status_check check (
    status in ('queued', 'sent', 'delivered', 'bounced', 'failed')
  )
);

-- Student activity timeline (audit/UX)
create table if not exists public.student_activity_logs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles (id) on delete cascade,
  enrollment_id uuid references public.enrollments (id) on delete set null,
  event_type text not null,
  summary text not null,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create index if not exists idx_student_activity_user
  on public.student_activity_logs (user_id, created_at desc);

-- Immutable admin audit log
create table if not exists public.admin_audit_logs (
  id uuid primary key default gen_random_uuid(),
  actor_id uuid references public.profiles (id) on delete set null,
  action text not null,
  entity_type text not null,
  entity_id text,
  before_state jsonb,
  after_state jsonb,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create index if not exists idx_admin_audit_entity
  on public.admin_audit_logs (entity_type, entity_id, created_at desc);
