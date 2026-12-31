-- Migration: 0004_enrollments_submissions_evaluations.sql
-- Purpose:
--   Core internship lifecycle tables enforcing YAXORA business rules:
--   - Free upfront enrollment; payment only after all required projects pass.
--   - At most ONE active internship slot per student (partial unique index).
--   - Sequential project progression & unlocking.
--   - 3-day submission grace period (end_date + grace_period_days).
--   - Versioned GitHub repository submissions with resubmission history.
--   - Non-executing static/AI evaluation runs & requirement-level results.

create table if not exists public.enrollments (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles (id) on delete restrict,
  domain_id uuid not null references public.internship_domains (id) on delete restrict,
  plan_id uuid not null references public.internship_plans (id) on delete restrict,
  referral_code_id uuid references public.referral_codes (id) on delete set null,

  reference_code text not null unique,
  offer_letter_ref text not null unique,
  idempotency_key text not null unique,

  -- Snapshots protect historical records if prices/names change later
  price_inr_snapshot integer not null,
  duration_days_snapshot smallint not null,
  grace_period_days_snapshot smallint not null default 3,

  -- All program calendar dates are evaluated in IST (Asia/Kolkata)
  enrolled_at timestamptz not null default now(),
  confirmed_at timestamptz,
  start_date date not null,
  end_date date not null,
  final_submission_date date not null,

  status text not null default 'awaiting_confirmation',
  all_projects_passed_at timestamptz,
  completed_at timestamptz,
  closed_at timestamptz,
  close_reason text,

  consent_accepted_at timestamptz,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),

  constraint enrollments_price_check check (price_inr_snapshot > 0),
  constraint enrollments_duration_check check (duration_days_snapshot in (15, 30, 45, 60, 90, 180)),
  constraint enrollments_dates_check check (
    end_date >= start_date and final_submission_date >= end_date
  ),
  constraint enrollments_status_check check (
    status in (
      'awaiting_confirmation',
      'active',
      'grace_period',
      'all_passed',
      'closed_incomplete',
      'completed',
      'cancelled'
    )
  )
);

-- BUSINESS RULE: Only ONE active internship slot per student.
-- Slot frees up when status becomes 'all_passed', 'completed', 'closed_incomplete', or 'cancelled'.
create unique index if not exists idx_enrollments_one_active_per_user
  on public.enrollments (user_id)
  where status in ('awaiting_confirmation', 'active', 'grace_period');

create index if not exists idx_enrollments_user_created
  on public.enrollments (user_id, created_at desc);

create index if not exists idx_enrollments_status
  on public.enrollments (status);

drop trigger if exists trg_enrollments_updated_at on public.enrollments;
create trigger trg_enrollments_updated_at
  before update on public.enrollments
  for each row execute function public.set_updated_at();

-- Per-enrollment sequential project slots
create table if not exists public.enrollment_projects (
  id uuid primary key default gen_random_uuid(),
  enrollment_id uuid not null references public.enrollments (id) on delete cascade,
  project_id uuid not null references public.projects (id) on delete restrict,
  sequence_order smallint not null,
  status text not null default 'locked',
  unlocked_at timestamptz,
  passed_at timestamptz,
  submission_deadline_date date,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),

  constraint enrollment_projects_unique_seq unique (enrollment_id, sequence_order),
  constraint enrollment_projects_unique_project unique (enrollment_id, project_id),
  constraint enrollment_projects_seq_check check (sequence_order between 1 and 6),
  constraint enrollment_projects_status_check check (
    status in (
      'locked',
      'open',
      'under_evaluation',
      'needs_changes',
      'passed',
      'closed'
    )
  )
);

create index if not exists idx_enrollment_projects_enrollment
  on public.enrollment_projects (enrollment_id, sequence_order);

drop trigger if exists trg_enrollment_projects_updated_at on public.enrollment_projects;
create trigger trg_enrollment_projects_updated_at
  before update on public.enrollment_projects
  for each row execute function public.set_updated_at();

-- Versioned student submissions (GitHub repository URLs)
create table if not exists public.submissions (
  id uuid primary key default gen_random_uuid(),
  enrollment_project_id uuid not null references public.enrollment_projects (id) on delete cascade,
  enrollment_id uuid not null references public.enrollments (id) on delete cascade,
  user_id uuid not null references public.profiles (id) on delete restrict,

  attempt_number integer not null,
  repo_url text not null,
  commit_sha text,
  branch_name text,
  notes text,

  submitted_at timestamptz not null default now(),
  submitted_at_ist date not null,
  deadline_date_snapshot date not null,
  in_time boolean not null,

  status text not null default 'pending_evaluation',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),

  constraint submissions_attempt_unique unique (enrollment_project_id, attempt_number),
  constraint submissions_attempt_check check (attempt_number >= 1),
  constraint submissions_repo_url_check check (
    repo_url ~* '^https://github\.com/[A-Za-z0-9_.-]+/[A-Za-z0-9_.-]+/?$'
  ),
  constraint submissions_status_check check (
    status in (
      'pending_evaluation',
      'under_evaluation',
      'evaluated_passed',
      'evaluated_needs_changes',
      'rejected_invalid_repo',
      'cancelled'
    )
  )
);

create index if not exists idx_submissions_project_attempt
  on public.submissions (enrollment_project_id, attempt_number desc);

create index if not exists idx_submissions_user
  on public.submissions (user_id, created_at desc);

create index if not exists idx_submissions_queue
  on public.submissions (status, submitted_at)
  where status in ('pending_evaluation', 'under_evaluation');

drop trigger if exists trg_submissions_updated_at on public.submissions;
create trigger trg_submissions_updated_at
  before update on public.submissions
  for each row execute function public.set_updated_at();

-- Evaluation runs (supports static/AI evaluation & human re-evaluation without executing student code)
create table if not exists public.evaluations (
  id uuid primary key default gen_random_uuid(),
  submission_id uuid not null references public.submissions (id) on delete cascade,
  enrollment_project_id uuid not null references public.enrollment_projects (id) on delete cascade,
  attempt_number integer not null,

  engine_version text not null,
  evaluation_mode text not null default 'automated_static',
  is_reevaluation boolean not null default false,
  replaces_evaluation_id uuid references public.evaluations (id) on delete set null,
  reviewer_id uuid references public.profiles (id) on delete set null,

  status text not null default 'queued',
  verdict text,
  summary text,
  requirements_total smallint not null default 0,
  requirements_met smallint not null default 0,
  report_json jsonb not null default '{}'::jsonb,

  started_at timestamptz,
  evaluated_at timestamptz,
  evaluated_at_ist date,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),

  constraint evaluations_mode_check check (
    evaluation_mode in ('automated_static', 'hybrid_review', 'manual_admin')
  ),
  constraint evaluations_status_check check (
    status in ('queued', 'running', 'completed', 'failed')
  ),
  constraint evaluations_verdict_check check (
    verdict is null or verdict in ('passed', 'needs_changes')
  ),
  constraint evaluations_counts_check check (
    requirements_total >= 0 and requirements_met >= 0 and requirements_met <= requirements_total
  )
);

create index if not exists idx_evaluations_submission
  on public.evaluations (submission_id, created_at desc);

create index if not exists idx_evaluations_project
  on public.evaluations (enrollment_project_id, created_at desc);

drop trigger if exists trg_evaluations_updated_at on public.evaluations;
create trigger trg_evaluations_updated_at
  before update on public.evaluations
  for each row execute function public.set_updated_at();

-- Per-requirement evaluation results
create table if not exists public.evaluation_requirement_results (
  id uuid primary key default gen_random_uuid(),
  evaluation_id uuid not null references public.evaluations (id) on delete cascade,
  project_requirement_id uuid not null references public.project_requirements (id) on delete restrict,
  req_code text not null,
  met boolean not null,
  feedback text not null,
  evidence_refs jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now(),

  constraint eval_req_results_unique unique (evaluation_id, project_requirement_id)
);

create index if not exists idx_eval_req_results_evaluation
  on public.evaluation_requirement_results (evaluation_id);
