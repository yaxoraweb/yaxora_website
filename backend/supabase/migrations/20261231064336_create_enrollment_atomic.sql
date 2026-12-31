create or replace function public.create_enrollment_atomic(
  p_user_id uuid,
  p_field_slug text,
  p_plan_days smallint,
  p_start_date date,
  p_referral_code text default null,
  p_consent_accepted_at timestamptz default now(),
  p_idempotency_key text default null
)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_today_ist date := (now() at time zone 'Asia/Kolkata')::date;
  v_profile record;
  v_existing record;
  v_domain record;
  v_plan record;
  v_referral record;
  v_referral_id uuid := null;
  v_end_date date;
  v_final_submission_date date;
  v_ref_code text;
  v_offer_ref text;
  v_enrollment_id uuid;
  v_plan_project_count integer;
  v_inserted_count integer;
  v_clean_ref text := nullif(upper(btrim(coalesce(p_referral_code, ''))), '');
  v_first_status text;
  v_first_unlocked_at timestamptz;
  v_age_years integer;
begin
  if p_idempotency_key is null or char_length(btrim(p_idempotency_key)) < 8 then
    raise exception 'INVALID_IDEMPOTENCY_KEY: Valid idempotency key is required.' using errcode = '22023';
  end if;

  if p_consent_accepted_at is null then
    raise exception 'CONSENT_REQUIRED: Terms confirmation timestamp is required.' using errcode = '22023';
  end if;

  -- 1. Idempotency check FIRST (returns same enrollment, never double-counts referral)
  select id, reference_code, offer_letter_ref, start_date, end_date, final_submission_date, price_inr_snapshot, status
  into v_existing
  from public.enrollments
  where user_id = p_user_id
    and idempotency_key = p_idempotency_key
  limit 1;

  if found then
    return jsonb_build_object(
      'ok', true,
      'idempotent_replay', true,
      'enrollment_id', v_existing.id,
      'reference_code', v_existing.reference_code,
      'offer_letter_ref', v_existing.offer_letter_ref,
      'start_date', v_existing.start_date,
      'end_date', v_existing.end_date,
      'final_submission_date', v_existing.final_submission_date,
      'price_inr', v_existing.price_inr_snapshot,
      'status', v_existing.status
    );
  end if;

  -- 2. Validate student profile & 18+ age strictly from date_of_birth (IST)
  select id, date_of_birth, profile_completed
  into v_profile
  from public.profiles
  where id = p_user_id
  limit 1;

  if not found then
    raise exception 'PROFILE_NOT_FOUND: Student profile not found.' using errcode = 'P0002';
  end if;

  if v_profile.date_of_birth is null then
    raise exception 'DOB_REQUIRED: Date of birth is required before enrolling.' using errcode = 'P0001';
  end if;

  v_age_years := date_part('year', age(v_today_ist, v_profile.date_of_birth))::integer;
  if v_age_years < 18 then
    raise exception 'AGE_RESTRICTED: YAXORA is currently available to users 18 and older.' using errcode = 'P0001';
  end if;

  if not coalesce(v_profile.profile_completed, false) then
    raise exception 'PROFILE_INCOMPLETE: Please complete your profile before enrolling.' using errcode = 'P0001';
  end if;

  -- 3. Validate start_date within [today_ist, today_ist + 13] (14-day window inclusive)
  if p_start_date is null or p_start_date < v_today_ist or p_start_date > (v_today_ist + 13) then
    raise exception 'INVALID_START_DATE: Start date must be within the next 14 days (IST).' using errcode = '22023';
  end if;

  -- 4. Load active domain & plan from DB (authoritative price & project_count)
  select id, slug, name
  into v_domain
  from public.internship_domains
  where slug = lower(btrim(p_field_slug))
    and is_active = true
  limit 1;

  if not found then
    raise exception 'DOMAIN_NOT_FOUND: Selected internship domain is not available.' using errcode = 'P0002';
  end if;

  select id, days, price_inr, project_count, grace_period_days
  into v_plan
  from public.internship_plans
  where days = p_plan_days
    and is_active = true
  limit 1;

  if not found then
    raise exception 'PLAN_NOT_FOUND: Selected internship plan is not available.' using errcode = 'P0002';
  end if;

  -- 5. Verify plan_projects count matches plan.project_count BEFORE inserting anything
  select count(*)::integer
  into v_plan_project_count
  from public.plan_projects
  where domain_id = v_domain.id
    and plan_id = v_plan.id
    and is_active = true;

  if v_plan_project_count <> v_plan.project_count then
    raise exception 'PROJECT_ALLOCATION_MISMATCH: Expected % projects for % (%d), found %.',
      v_plan.project_count, v_domain.slug, v_plan.days, v_plan_project_count
      using errcode = 'P0001';
  end if;

  -- 6. Atomic referral check & redemption with row lock (FOR UPDATE prevents race conditions)
  if v_clean_ref is not null then
    select id, is_active, max_uses, used_count, expires_at
    into v_referral
    from public.referral_codes
    where code = v_clean_ref
    for update;

    if not found or not v_referral.is_active then
      raise exception 'INVALID_REFERRAL: Referral code is invalid or inactive.' using errcode = '22023';
    end if;

    if v_referral.expires_at is not null and v_referral.expires_at <= now() then
      raise exception 'REFERRAL_EXPIRED: Referral code has expired.' using errcode = '22023';
    end if;

    if v_referral.max_uses is not null and v_referral.used_count >= v_referral.max_uses then
      raise exception 'REFERRAL_EXHAUSTED: Referral code usage limit has been reached.' using errcode = '22023';
    end if;

    update public.referral_codes
    set used_count = used_count + 1,
        updated_at = now()
    where id = v_referral.id;

    v_referral_id := v_referral.id;
  end if;

  -- 7. Compute inclusive end_date (start day is Day 1) and grace deadline
  v_end_date := p_start_date + (v_plan.days - 1);
  v_final_submission_date := v_end_date + v_plan.grace_period_days;
  v_ref_code := 'ENR-' || upper(encode(gen_random_bytes(4), 'hex'));
  v_offer_ref := 'YX-OL-' || upper(encode(gen_random_bytes(4), 'hex'));

  -- 8. Insert enrollment (unique partial index enforces one active internship per student)
  insert into public.enrollments (
    user_id,
    domain_id,
    plan_id,
    referral_code_id,
    reference_code,
    offer_letter_ref,
    idempotency_key,
    price_inr_snapshot,
    duration_days_snapshot,
    grace_period_days_snapshot,
    confirmed_at,
    start_date,
    end_date,
    final_submission_date,
    status,
    consent_accepted_at
  ) values (
    p_user_id,
    v_domain.id,
    v_plan.id,
    v_referral_id,
    v_ref_code,
    v_offer_ref,
    p_idempotency_key,
    v_plan.price_inr,
    v_plan.days,
    v_plan.grace_period_days,
    p_consent_accepted_at,
    p_start_date,
    v_end_date,
    v_final_submission_date,
    'active',
    p_consent_accepted_at
  )
  returning id into v_enrollment_id;

  -- 9. Allocate projects in sequence:
  --    Future start_date -> EVERY project stays 'locked' until start_date (IST).
  --    start_date = today (IST) -> project 1 opens immediately, rest 'locked'.
  if p_start_date = v_today_ist then
    v_first_status := 'open';
    v_first_unlocked_at := now();
  else
    v_first_status := 'locked';
    v_first_unlocked_at := null;
  end if;

  insert into public.enrollment_projects (
    enrollment_id,
    project_id,
    sequence_order,
    status,
    unlocked_at,
    submission_deadline_date
  )
  select
    v_enrollment_id,
    pp.project_id,
    pp.sequence_order,
    case when pp.sequence_order = 1 then v_first_status else 'locked' end,
    case when pp.sequence_order = 1 then v_first_unlocked_at else null end,
    v_final_submission_date
  from public.plan_projects pp
  where pp.domain_id = v_domain.id
    and pp.plan_id = v_plan.id
    and pp.is_active = true
  order by pp.sequence_order asc;

  get diagnostics v_inserted_count = row_count;
  if v_inserted_count <> v_plan.project_count then
    raise exception 'PROJECT_ALLOCATION_MISMATCH: Allocated % of % required projects.',
      v_inserted_count, v_plan.project_count
      using errcode = 'P0001';
  end if;

  return jsonb_build_object(
    'ok', true,
    'idempotent_replay', false,
    'enrollment_id', v_enrollment_id,
    'reference_code', v_ref_code,
    'offer_letter_ref', v_offer_ref,
    'start_date', p_start_date,
    'end_date', v_end_date,
    'final_submission_date', v_final_submission_date,
    'price_inr', v_plan.price_inr,
    'projects_allocated', v_inserted_count,
    'status', 'active'
  );
end;
$$;

revoke execute on function public.create_enrollment_atomic(
  uuid, text, smallint, date, text, timestamptz, text
) from public, anon, authenticated;

grant execute on function public.create_enrollment_atomic(
  uuid, text, smallint, date, text, timestamptz, text
) to service_role;
