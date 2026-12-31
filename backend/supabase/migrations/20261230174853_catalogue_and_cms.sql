-- Migration: 0003_catalogue_and_cms.sql
-- Purpose:
--   Normalized public catalogue and website CMS tables:
--   - internship_domains (8 fields)
--   - internship_tiers (exact requirement counts 4, 5, 6, 7, 8, 9)
--   - internship_plans (15, 30, 45, 60, 90, 180 days)
--   - projects (canonical briefs, versioned)
--   - project_requirements (R1..Rn with evidence hints)
--   - plan_projects (domain x plan x sequential order -> project)
--   - referral_codes
--   - site_faqs & site_content_blocks (for DB-driven website content)

create table if not exists public.internship_domains (
  id uuid primary key default gen_random_uuid(),
  display_number text not null unique,
  slug text not null unique,
  name text not null unique,
  category text not null,
  description text not null,
  focus_areas text[] not null default '{}',
  icon_key text not null,
  icon_src text,
  is_active boolean not null default true,
  sort_order smallint not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),

  constraint internship_domains_category_check
    check (category in ('build', 'data-ai', 'secure-operate')),
  constraint internship_domains_slug_check
    check (slug ~ '^[a-z0-9-]+$')
);

drop trigger if exists trg_internship_domains_updated_at on public.internship_domains;
create trigger trg_internship_domains_updated_at
  before update on public.internship_domains
  for each row execute function public.set_updated_at();

create table if not exists public.internship_tiers (
  id uuid primary key default gen_random_uuid(),
  tier_order smallint not null unique,
  slug text not null unique,
  name text not null unique,
  description text not null,
  concepts_combined text not null,
  exact_requirements_count smallint not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),

  constraint internship_tiers_order_check check (tier_order between 1 and 6),
  constraint internship_tiers_req_count_check check (exact_requirements_count = tier_order + 3),
  constraint internship_tiers_slug_check check (
    slug in ('beginner', 'intermediate', 'advanced', 'advanced-plus', 'expert', 'capstone')
  )
);

drop trigger if exists trg_internship_tiers_updated_at on public.internship_tiers;
create trigger trg_internship_tiers_updated_at
  before update on public.internship_tiers
  for each row execute function public.set_updated_at();

create table if not exists public.internship_plans (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  days smallint not null unique,
  tier_id uuid not null references public.internship_tiers (id) on delete restrict,
  price_inr integer not null,
  currency text not null default 'INR',
  project_count smallint not null,
  pace_days smallint not null,
  grace_period_days smallint not null default 3,
  theme_sequence text[] not null default '{}',
  is_popular boolean not null default false,
  is_best_value boolean not null default false,
  is_active boolean not null default true,
  sort_order smallint not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),

  constraint internship_plans_days_check check (days in (15, 30, 45, 60, 90, 180)),
  constraint internship_plans_price_check check (price_inr > 0),
  constraint internship_plans_currency_check check (currency = 'INR'),
  constraint internship_plans_project_count_check check (project_count between 1 and 6),
  constraint internship_plans_pace_check check (pace_days > 0),
  constraint internship_plans_grace_check check (grace_period_days >= 0)
);

drop trigger if exists trg_internship_plans_updated_at on public.internship_plans;
create trigger trg_internship_plans_updated_at
  before update on public.internship_plans
  for each row execute function public.set_updated_at();

-- Canonical project catalogue (supports versioning without breaking past enrollments)
create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  code text not null,
  version smallint not null default 1,
  domain_id uuid not null references public.internship_domains (id) on delete restrict,
  tier_id uuid not null references public.internship_tiers (id) on delete restrict,
  theme_code text not null,
  title text not null,
  overview text not null,
  starter_repo_url text,
  core_stack text[] not null default '{}',
  alternatives text[] not null default '{}',
  deliverables text[] not null default '{}',
  evaluation_criteria jsonb not null default '{}'::jsonb,
  metadata jsonb not null default '{}'::jsonb,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),

  constraint projects_code_version_unique unique (code, version),
  constraint projects_theme_code_check check (theme_code in ('T1', 'T2', 'T3', 'T4', 'T5', 'T6')),
  constraint projects_version_check check (version >= 1)
);

create index if not exists idx_projects_domain_tier
  on public.projects (domain_id, tier_id) where is_active;

drop trigger if exists trg_projects_updated_at on public.projects;
create trigger trg_projects_updated_at
  before update on public.projects
  for each row execute function public.set_updated_at();

-- Individual requirements per project (Beginner 4, Intermediate 5, Advanced 6, Advanced+ 7, Expert 8, Capstone 9)
create table if not exists public.project_requirements (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.projects (id) on delete cascade,
  req_code text not null,
  sort_order smallint not null,
  requirement_text text not null,
  evidence_hint text not null,
  evaluation_rule jsonb not null default '{}'::jsonb,
  is_mandatory boolean not null default true,
  created_at timestamptz not null default now(),

  constraint project_requirements_unique_code unique (project_id, req_code),
  constraint project_requirements_unique_order unique (project_id, sort_order),
  constraint project_requirements_order_check check (sort_order >= 1)
);

-- Exact mapping: Domain + Plan + Sequence Order -> Project
create table if not exists public.plan_projects (
  id uuid primary key default gen_random_uuid(),
  domain_id uuid not null references public.internship_domains (id) on delete restrict,
  plan_id uuid not null references public.internship_plans (id) on delete restrict,
  project_id uuid not null references public.projects (id) on delete restrict,
  sequence_order smallint not null,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),

  constraint plan_projects_unique_slot unique (domain_id, plan_id, sequence_order),
  constraint plan_projects_unique_project unique (domain_id, plan_id, project_id),
  constraint plan_projects_seq_check check (sequence_order between 1 and 6)
);

create index if not exists idx_plan_projects_lookup
  on public.plan_projects (domain_id, plan_id, sequence_order) where is_active;

-- Referral / partner codes (validated server-side)
create table if not exists public.referral_codes (
  id uuid primary key default gen_random_uuid(),
  code text not null unique,
  label text not null,
  partner_type text not null default 'partner',
  is_active boolean not null default true,
  max_uses integer,
  used_count integer not null default 0,
  expires_at timestamptz,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),

  constraint referral_codes_upper_check check (code = upper(code)),
  constraint referral_codes_pattern_check check (code ~ '^[A-Z0-9-]{4,20}$'),
  constraint referral_codes_partner_type_check check (
    partner_type in ('partner', 'campus', 'student', 'campaign')
  ),
  constraint referral_codes_uses_check check (
    used_count >= 0 and (max_uses is null or max_uses >= 0)
  )
);

drop trigger if exists trg_referral_codes_updated_at on public.referral_codes;
create trigger trg_referral_codes_updated_at
  before update on public.referral_codes
  for each row execute function public.set_updated_at();

-- Website FAQs (supports homepage, internships, academy, dashboard help)
create table if not exists public.site_faqs (
  id uuid primary key default gen_random_uuid(),
  scope text not null default 'home',
  slug text not null,
  question text not null,
  plain_answer text not null,
  answer_parts jsonb not null default '[]'::jsonb,
  sort_order smallint not null default 0,
  is_published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),

  constraint site_faqs_scope_slug_unique unique (scope, slug),
  constraint site_faqs_scope_check check (
    scope in ('home', 'internships', 'academy', 'dashboard_help')
  )
);

drop trigger if exists trg_site_faqs_updated_at on public.site_faqs;
create trigger trg_site_faqs_updated_at
  before update on public.site_faqs
  for each row execute function public.set_updated_at();

-- Structured CMS blocks for database-driven website sections (how-it-works, facts, steps, etc.)
create table if not exists public.site_content_blocks (
  id uuid primary key default gen_random_uuid(),
  page_key text not null,
  block_key text not null,
  title text,
  content jsonb not null default '{}'::jsonb,
  sort_order smallint not null default 0,
  is_published boolean not null default true,
  updated_by uuid references public.profiles (id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),

  constraint site_content_blocks_unique unique (page_key, block_key)
);

drop trigger if exists trg_site_content_blocks_updated_at on public.site_content_blocks;
create trigger trg_site_content_blocks_updated_at
  before update on public.site_content_blocks
  for each row execute function public.set_updated_at();
