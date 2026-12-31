alter table public.submissions
  add column if not exists idempotency_key text;

create unique index if not exists idx_submissions_user_idempotency
  on public.submissions (user_id, idempotency_key)
  where idempotency_key is not null;

create or replace function public.submit_project_atomic(
  p_user_id uuid,
  p_enrollment_project_id uuid,
  p_repo_url text,
  p_commit_sha text,
  p_branch_name text,
  p_notes text default null,
  p_idempotency_key text default null
)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_today_ist date := (now() at time zone 'Asia/Kolkata')::date;
  v_day_start_utc timestamptz := (v_today_ist::timestamp at time zone 'Asia/Kolkata');
  v_existing record;
  v_ep record;
  v_enr record;
  v_prev_status text;
  v_last_submitted_at timestamptz;
  v_daily_count integer;
  v_next_attempt integer;
  v_in_time boolean;
  v_submission_id uuid;
  v_evaluation_id uuid;
  v_clean_notes text := nullif(btrim(coalesce(p_notes, '')), '');
  v_clean_key text := nullif(btrim(coalesce(p_idempotency_key, '')), '');
begin
  if p_repo_url is null or p_repo_url !~* '^https://github\.com/[A-Za-z0-9_.-]+/[A-Za-z0-9_.-]+/?$' then
    raise exception 'INVALID_REPO_URL: Please submit a valid public github.com repository URL.' using errcode = '22023';
  end if;

  if p_commit_sha is null or p_commit_sha !~* '^[0-9a-f]{40}$' then
    raise exception 'INVALID_COMMIT_SHA: A valid pinned commit SHA is required.' using errcode = '22023';
  end if;

  if v_clean_key is not null then
    select id, enrollment_project_id, enrollment_id, attempt_number, repo_url, commit_sha, branch_name, status, in_time, submitted_at, submitted_at_ist
    into v_existing
    from public.submissions
    where user_id = p_user_id
      and idempotency_key = v_clean_key
    limit 1;

    if found then
      return jsonb_build_object(
        'ok', true,
        'idempotent_replay', true,
        'submission_id', v_existing.id,
        'enrollment_project_id', v_existing.enrollment_project_id,
        'enrollment_id', v_existing.enrollment_id,
        'attempt_number', v_existing.attempt_number,
        'repo_url', v_existing.repo_url,
        'commit_sha', v_existing.commit_sha,
        'branch_name', v_existing.branch_name,
        'status', v_existing.status,
        'in_time', v_existing.in_time,
        'submitted_at', v_existing.submitted_at,
        'submitted_at_ist', v_existing.submitted_at_ist
      );
    end if;
  end if;

  select id, enrollment_id, project_id, sequence_order, status
  into v_ep
  from public.enrollment_projects
  where id = p_enrollment_project_id
  for update;

  if not found then
    raise exception 'PROJECT_NOT_FOUND: Project not found.' using errcode = 'P0002';
  end if;

  select id, user_id, start_date, end_date, final_submission_date, status
  into v_enr
  from public.enrollments
  where id = v_ep.enrollment_id
  limit 1;

  if not found or v_enr.user_id <> p_user_id then
    raise exception 'FORBIDDEN: You do not have access to this project.' using errcode = '42501';
  end if;

  if v_enr.status not in ('active', 'grace_period') then
    raise exception 'ENROLLMENT_CLOSED: This enrollment is not accepting submissions.' using errcode = 'P0001';
  end if;

  if v_enr.start_date > v_today_ist then
    raise exception 'NOT_STARTED: Submissions open on your start date (% IST).', v_enr.start_date using errcode = 'P0001';
  end if;

  if v_ep.sequence_order > 1 then
    select status into v_prev_status
    from public.enrollment_projects
    where enrollment_id = v_enr.id
      and sequence_order = v_ep.sequence_order - 1
    limit 1;

    if coalesce(v_prev_status, '') <> 'passed' then
      raise exception 'PROJECT_LOCKED: Pass Project % before submitting this project.', v_ep.sequence_order - 1 using errcode = 'P0001';
    end if;
  end if;

  if v_ep.status = 'passed' then
    raise exception 'ALREADY_PASSED: This project has already passed and cannot be resubmitted.' using errcode = 'P0001';
  end if;

  if v_ep.status = 'under_evaluation'
     or exists (
       select 1 from public.submissions s
       where s.enrollment_project_id = v_ep.id
         and s.status in ('pending_evaluation', 'under_evaluation')
     )
     or exists (
       select 1 from public.evaluations ev
       where ev.enrollment_project_id = v_ep.id
         and ev.status in ('queued', 'running')
     ) then
    raise exception 'EVALUATION_IN_PROGRESS: A submission for this project is currently pending evaluation.' using errcode = 'P0001';
  end if;

  if v_today_ist > v_enr.final_submission_date then
    raise exception 'GRACE_PERIOD_ENDED: The final submission deadline (% 23:59 IST) has passed.', v_enr.final_submission_date using errcode = 'P0001';
  end if;
  v_in_time := (v_today_ist <= v_enr.final_submission_date);

  select max(s.submitted_at)
  into v_last_submitted_at
  from public.submissions s
  where s.enrollment_project_id = v_ep.id
    and s.status not in ('rejected_invalid_repo', 'cancelled')
    and not exists (
      select 1 from public.evaluations ev
      where ev.submission_id = s.id
        and ev.status = 'failed'
    );

  if v_last_submitted_at is not null and (now() - v_last_submitted_at) < interval '10 minutes' then
    raise exception 'COOLDOWN_ACTIVE: Please wait 10 minutes between submissions for this project.' using errcode = 'P0001';
  end if;

  select count(*)::integer
  into v_daily_count
  from public.submissions s
  where s.user_id = p_user_id
    and s.submitted_at >= v_day_start_utc
    and s.status not in ('rejected_invalid_repo', 'cancelled')
    and not exists (
      select 1 from public.evaluations ev
      where ev.submission_id = s.id
        and ev.status = 'failed'
    );

  if v_daily_count >= 5 then
    raise exception 'DAILY_LIMIT_REACHED: You have reached the limit of 5 submissions today (IST).' using errcode = 'P0001';
  end if;

  select coalesce(max(attempt_number), 0) + 1
  into v_next_attempt
  from public.submissions
  where enrollment_project_id = v_ep.id;

  insert into public.submissions (
    enrollment_project_id,
    enrollment_id,
    user_id,
    attempt_number,
    repo_url,
    commit_sha,
    branch_name,
    notes,
    submitted_at,
    submitted_at_ist,
    deadline_date_snapshot,
    in_time,
    status,
    idempotency_key
  ) values (
    v_ep.id,
    v_enr.id,
    p_user_id,
    v_next_attempt,
    p_repo_url,
    lower(p_commit_sha),
    coalesce(nullif(btrim(p_branch_name), ''), 'main'),
    v_clean_notes,
    now(),
    v_today_ist,
    v_enr.final_submission_date,
    v_in_time,
    'pending_evaluation',
    v_clean_key
  )
  returning id into v_submission_id;

  insert into public.evaluations (
    submission_id,
    enrollment_project_id,
    attempt_number,
    engine_version,
    evaluation_mode,
    status
  ) values (
    v_submission_id,
    v_ep.id,
    v_next_attempt,
    'v1.2',
    'automated_static',
    'queued'
  )
  returning id into v_evaluation_id;

  update public.enrollment_projects
  set status = 'under_evaluation',
      updated_at = now()
  where id = v_ep.id;

  return jsonb_build_object(
    'ok', true,
    'idempotent_replay', false,
    'submission_id', v_submission_id,
    'evaluation_id', v_evaluation_id,
    'enrollment_project_id', v_ep.id,
    'enrollment_id', v_enr.id,
    'attempt_number', v_next_attempt,
    'repo_url', p_repo_url,
    'commit_sha', lower(p_commit_sha),
    'branch_name', coalesce(nullif(btrim(p_branch_name), ''), 'main'),
    'status', 'pending_evaluation',
    'in_time', v_in_time,
    'submitted_at', now(),
    'submitted_at_ist', v_today_ist
  );
end;
$$;

revoke execute on function public.submit_project_atomic(
  uuid, uuid, text, text, text, text, text
) from public, anon, authenticated;

grant execute on function public.submit_project_atomic(
  uuid, uuid, text, text, text, text, text
) to service_role;
