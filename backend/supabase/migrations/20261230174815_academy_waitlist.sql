-- Migration: academy_waitlist
-- Stores anonymous waitlist & course-interest submissions for YAXORA Academy.
-- RLS allows anonymous INSERT only. No SELECT, UPDATE, or DELETE policies exist.

create table if not exists public.academy_waitlist (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  student_category text not null,
  courses text[] not null,
  other_course text,
  price_opinion text,
  preferred_time text,
  goal text,
  created_at timestamptz not null default now(),

  constraint academy_waitlist_email_unique unique (email),
  constraint academy_waitlist_email_lower check (email = lower(email)),
  constraint academy_waitlist_email_len check (char_length(email) between 5 and 254),
  constraint academy_waitlist_name_len check (char_length(btrim(name)) between 2 and 120),
  constraint academy_waitlist_student_category_check check (
    student_category in ('school', 'college', 'other')
  ),
  constraint academy_waitlist_courses_count check (
    cardinality(courses) between 1 and 3
  ),
  constraint academy_waitlist_other_course_len check (
    other_course is null or char_length(other_course) <= 100
  ),
  constraint academy_waitlist_price_opinion_check check (
    price_opinion is null or price_opinion in ('yes', 'maybe', 'too_high')
  ),
  constraint academy_waitlist_preferred_time_check check (
    preferred_time is null or preferred_time in ('weekday_evenings', 'weekends', 'either')
  ),
  constraint academy_waitlist_goal_len check (
    goal is null or char_length(goal) <= 500
  )
);

alter table public.academy_waitlist enable row level security;

revoke all on table public.academy_waitlist from anon, authenticated;
grant insert on table public.academy_waitlist to anon, authenticated;

drop policy if exists "Allow anonymous waitlist inserts" on public.academy_waitlist;

create policy "Allow anonymous waitlist inserts"
  on public.academy_waitlist
  for insert
  to anon, authenticated
  with check (true);
