-- Migration: 0002_extensions_and_core_auth.sql
-- Purpose:
--   1. Enable required extensions (pgcrypto).
--   2. Add shared updated_at trigger helper.
--   3. Extend public.profiles safely without modifying 0001_student_profiles.sql.
--   4. Fix the role-escalation gap in 0001_student_profiles.sql.
--   5. Add immutable student consent log and RBAC admin role tables + is_admin().

create extension if not exists pgcrypto;

-- Shared trigger helper for updated_at columns
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at := now();
  return new;
end;
$$;

-- Extend public.profiles with fields used by the dashboard, onboarding & compliance
alter table public.profiles
  add column if not exists certificate_name text,
  add column if not exists graduation_year text,
  add column if not exists github_username text,
  add column if not exists account_status text not null default 'active',
  add column if not exists terms_accepted_at timestamptz,
  add column if not exists privacy_policy_accepted_at timestamptz,
  add column if not exists marketing_opt_in boolean not null default false,
  add column if not exists preferences jsonb not null default '{}'::jsonb,
  add column if not exists deleted_at timestamptz;

do $$
begin
  if not exists (
    select 1 from pg_constraint where conname = 'profiles_account_status_check'
  ) then
    alter table public.profiles
      add constraint profiles_account_status_check
      check (account_status in ('active', 'suspended', 'deactivated'));
  end if;

  if not exists (
    select 1 from pg_constraint where conname = 'profiles_graduation_year_check'
  ) then
    alter table public.profiles
      add constraint profiles_graduation_year_check
      check (graduation_year is null or graduation_year ~ '^[0-9]{4}$');
  end if;

  if not exists (
    select 1 from pg_constraint where conname = 'profiles_github_username_len'
  ) then
    alter table public.profiles
      add constraint profiles_github_username_len
      check (github_username is null or char_length(github_username) between 1 and 39);
  end if;
end $$;

drop trigger if exists trg_profiles_updated_at on public.profiles;
create trigger trg_profiles_updated_at
  before update on public.profiles
  for each row execute function public.set_updated_at();

-- Keep certificate_name initialized to full_name on signup when not provided
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  v_full_name text;
begin
  v_full_name := coalesce(
    new.raw_user_meta_data ->> 'full_name',
    new.raw_user_meta_data ->> 'name',
    ''
  );

  insert into public.profiles (id, full_name, certificate_name, email, avatar_url)
  values (
    new.id,
    v_full_name,
    nullif(btrim(v_full_name), ''),
    coalesce(new.email, ''),
    new.raw_user_meta_data ->> 'avatar_url'
  )
  on conflict (id) do nothing;

  return new;
end;
$$;

-- Admin RBAC tables (granular permissions alongside profiles.role)
create table if not exists public.admin_roles (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  description text,
  permissions text[] not null default '{}',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),

  constraint admin_roles_slug_check check (slug ~ '^[a-z0-9_]+$')
);

drop trigger if exists trg_admin_roles_updated_at on public.admin_roles;
create trigger trg_admin_roles_updated_at
  before update on public.admin_roles
  for each row execute function public.set_updated_at();

create table if not exists public.admin_role_assignments (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles (id) on delete cascade,
  role_id uuid not null references public.admin_roles (id) on delete restrict,
  assigned_by uuid references public.profiles (id) on delete set null,
  assigned_at timestamptz not null default now(),

  constraint admin_role_assignments_unique unique (user_id, role_id)
);

create index if not exists idx_admin_role_assignments_user
  on public.admin_role_assignments (user_id);

-- Security-definer helper for RLS policies
create or replace function public.is_admin(p_user_id uuid default auth.uid())
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.profiles p
    where p.id = p_user_id
      and p.role = 'admin'
      and p.account_status = 'active'
  )
  or exists (
    select 1
    from public.admin_role_assignments ara
    join public.profiles p on p.id = ara.user_id
    where ara.user_id = p_user_id
      and p.account_status = 'active'
  );
$$;

-- Permission-aware admin check
create or replace function public.has_admin_permission(
  p_permission text,
  p_user_id uuid default auth.uid()
)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.admin_role_assignments ara
    join public.admin_roles ar on ar.id = ara.role_id
    join public.profiles p on p.id = ara.user_id
    where ara.user_id = p_user_id
      and p.account_status = 'active'
      and (
        ar.slug = 'super_admin'
        or p_permission = any (ar.permissions)
        or '*' = any (ar.permissions)
      )
  );
$$;

-- SECURITY FIX for 0001_student_profiles.sql:
-- Block non-admin/non-service-role users from escalating role, account_status, or deleted_at.
create or replace function public.prevent_profile_privilege_escalation()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  -- Allow privileged DB roles (service_role, postgres, supabase_admin)
  if current_user in ('service_role', 'postgres', 'supabase_admin')
     or auth.role() = 'service_role' then
    return new;
  end if;

  if tg_op = 'INSERT' then
    if new.role <> 'student' or new.account_status <> 'active' or new.deleted_at is not null then
      raise exception 'Students cannot assign elevated role or account status.';
    end if;
    return new;
  end if;

  if tg_op = 'UPDATE' then
    if not public.is_admin(auth.uid()) then
      if new.role is distinct from old.role then
        raise exception 'Forbidden: cannot modify profile role.';
      end if;
      if new.account_status is distinct from old.account_status then
        raise exception 'Forbidden: cannot modify account status.';
      end if;
      if new.deleted_at is distinct from old.deleted_at then
        raise exception 'Forbidden: cannot modify deleted_at.';
      end if;
      if new.id is distinct from old.id then
        raise exception 'Forbidden: cannot modify profile id.';
      end if;
    end if;
  end if;

  return new;
end;
$$;

drop trigger if exists trg_profiles_prevent_escalation on public.profiles;
create trigger trg_profiles_prevent_escalation
  before insert or update on public.profiles
  for each row execute function public.prevent_profile_privilege_escalation();

-- Immutable consent & privacy acceptance log
create table if not exists public.student_consents (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles (id) on delete cascade,
  consent_type text not null,
  policy_version text not null,
  accepted boolean not null,
  accepted_at timestamptz not null default now(),
  metadata jsonb not null default '{}'::jsonb,

  constraint student_consents_type_check check (
    consent_type in (
      'terms_of_service',
      'privacy_policy',
      'parental_consent',
      'internship_rules',
      'marketing_email',
      'certificate_name_confirmation'
    )
  )
);

create index if not exists idx_student_consents_user_type
  on public.student_consents (user_id, consent_type, accepted_at desc);

create index if not exists idx_profiles_email_lower
  on public.profiles (lower(email));
