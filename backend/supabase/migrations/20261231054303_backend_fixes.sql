-- YAXORA 0009. Run on the DEVELOPMENT project only, then test.
-- Assumes enrollments, evaluations and result tables are still empty.
begin;

-- 1. Profiles: age and student ID
alter table public.profiles
  add column if not exists date_of_birth date,
  add column if not exists student_code text;
create unique index if not exists profiles_student_code_key
  on public.profiles (student_code) where student_code is not null;

create or replace function public.protect_profile_fields()
returns trigger language plpgsql set search_path = public as $$
begin
  if coalesce(auth.role(), '') in ('anon','authenticated')
     and not public.is_admin(auth.uid()) then
    if tg_op = 'INSERT' then
      new.parental_consent_confirmed := false;
      new.student_code := null;
    elsif new.parental_consent_confirmed is distinct from old.parental_consent_confirmed
       or new.student_code is distinct from old.student_code
       or new.email is distinct from old.email
       or (old.date_of_birth is not null and new.date_of_birth is distinct from old.date_of_birth)
       or (new.date_of_birth is null and new.is_under_18 is distinct from old.is_under_18) then
      raise exception 'This profile field cannot be changed by the student';
    end if;
  end if;
  if new.date_of_birth is not null then
    new.is_under_18 := new.date_of_birth > (current_date - interval '18 years');
  end if;
  return new;
end $$;
create trigger trg_protect_profile_fields
  before insert or update on public.profiles
  for each row execute function public.protect_profile_fields();

-- 2. Parental consent
create table public.parental_consents (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  parent_name text not null,
  parent_email text not null,
  method text not null,
  verification_ref text,
  token_hash text,
  policy_version text not null,
  status text not null default 'pending'
    check (status in ('pending','verified','rejected','withdrawn')),
  requested_at timestamptz not null default now(),
  expires_at timestamptz,
  verified_at timestamptz,
  withdrawn_at timestamptz
);
create index parental_consents_user_idx on public.parental_consents (user_id);
alter table public.parental_consents enable row level security;
revoke all on public.parental_consents from anon, authenticated;
grant select (id, user_id, parent_name, parent_email, status, requested_at, verified_at)
  on public.parental_consents to authenticated;
grant all on public.parental_consents to service_role;
create policy own_consent_read on public.parental_consents
  for select to authenticated using (user_id = auth.uid());

create or replace function public.require_age_and_consent()
returns trigger language plpgsql security definer set search_path = public as $$
declare dob date;
begin
  select date_of_birth into dob from profiles where id = new.user_id;
  if dob is null then
    raise exception 'Date of birth is required before enrolling';
  end if;
  if dob > current_date - interval '18 years' and not exists (
    select 1 from parental_consents
    where user_id = new.user_id and status = 'verified') then
    raise exception 'Verified parental consent is required';
  end if;
  return new;
end $$;
create trigger trg_require_age_and_consent
  before insert on public.enrollments
  for each row execute function public.require_age_and_consent();

-- 3. Evaluation: three verdicts, paid report kept separate
alter table public.evaluation_requirement_results
  add column verdict text not null check (verdict in ('MET','NOT_MET','UNVERIFIED')),
  drop column met;

create table public.evaluation_reports (
  evaluation_id uuid primary key references public.evaluations(id) on delete cascade,
  enrollment_id uuid not null references public.enrollments(id) on delete cascade,
  summary text,
  report_json jsonb not null default '{}',
  quality_scores jsonb not null default '{}',
  created_at timestamptz not null default now()
);
create index evaluation_reports_enrollment_idx on public.evaluation_reports (enrollment_id);
alter table public.evaluation_reports enable row level security;
revoke all on public.evaluation_reports from anon, authenticated;
grant select on public.evaluation_reports to authenticated;
grant all on public.evaluation_reports to service_role;
create policy paid_report_read on public.evaluation_reports
  for select to authenticated using (exists (
    select 1 from public.enrollments e
    join public.payments p on p.enrollment_id = e.id and p.status = 'paid'
    where e.id = evaluation_reports.enrollment_id and e.user_id = auth.uid()));
alter table public.evaluations drop column report_json, drop column summary;

-- 4. File fingerprints (server only)
create table public.submission_file_hashes (
  submission_id uuid not null references public.submissions(id) on delete cascade,
  path text not null,
  sha256 text not null,
  primary key (submission_id, path)
);
create index submission_file_hashes_sha_idx on public.submission_file_hashes (sha256);
alter table public.submission_file_hashes enable row level security;
revoke all on public.submission_file_hashes from anon, authenticated;
grant all on public.submission_file_hashes to service_role;

-- 5. Cashfree, optional LinkedIn link, indexes
alter table public.payments alter column gateway set default 'cashfree';
alter table public.enrollments add column if not exists linkedin_post_url text;
create index if not exists evaluations_queue_idx
  on public.evaluations (created_at) where status = 'queued';
create index if not exists submissions_user_time_idx
  on public.submissions (user_id, submitted_at desc);

commit;
