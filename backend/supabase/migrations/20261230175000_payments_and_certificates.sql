-- Migration: 0005_payments_and_certificates.sql
-- Purpose:
--   - Payments supporting Razorpay or Cashfree (NO card/UPI/banking secrets stored)
--   - Idempotent webhook event log
--   - Refund requests & records
--   - Invoices
--   - Certificates with unique YX-YY-XXXX-XXXX code, revocation & verification log
--   - Public SECURITY DEFINER RPC verify_certificate() exposing ONLY public fields

create table if not exists public.payments (
  id uuid primary key default gen_random_uuid(),
  enrollment_id uuid not null references public.enrollments (id) on delete restrict,
  user_id uuid not null references public.profiles (id) on delete restrict,

  gateway text not null default 'razorpay',
  gateway_order_id text,
  gateway_payment_id text,
  gateway_signature_verified boolean not null default false,
  settlement_reference text,
  idempotency_key text not null unique,

  amount_inr integer not null,
  currency text not null default 'INR',
  status text not null default 'created',
  failure_reason text,
  receipt_number text unique,
  metadata jsonb not null default '{}'::jsonb,

  initiated_at timestamptz not null default now(),
  paid_at timestamptz,
  failed_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),

  constraint payments_gateway_check check (gateway in ('razorpay', 'cashfree')),
  constraint payments_amount_check check (amount_inr > 0),
  constraint payments_currency_check check (currency = 'INR'),
  constraint payments_status_check check (
    status in (
      'created',
      'pending',
      'processing',
      'paid',
      'failed',
      'refunded',
      'partially_refunded',
      'cancelled'
    )
  )
);

-- Prevent duplicate gateway transaction IDs
create unique index if not exists idx_payments_gateway_order
  on public.payments (gateway, gateway_order_id)
  where gateway_order_id is not null;

create unique index if not exists idx_payments_gateway_payment
  on public.payments (gateway, gateway_payment_id)
  where gateway_payment_id is not null;

-- Only ONE successful paid record per enrollment
create unique index if not exists idx_payments_one_paid_per_enrollment
  on public.payments (enrollment_id)
  where status = 'paid';

create index if not exists idx_payments_user
  on public.payments (user_id, created_at desc);

drop trigger if exists trg_payments_updated_at on public.payments;
create trigger trg_payments_updated_at
  before update on public.payments
  for each row execute function public.set_updated_at();

-- Idempotent webhook log (server-only access)
create table if not exists public.payment_webhook_events (
  id uuid primary key default gen_random_uuid(),
  gateway text not null,
  event_id text not null,
  event_type text not null,
  payment_id uuid references public.payments (id) on delete set null,
  signature_valid boolean not null,
  payload jsonb not null default '{}'::jsonb,
  processed_at timestamptz,
  processing_error text,
  received_at timestamptz not null default now(),

  constraint payment_webhook_events_unique unique (gateway, event_id),
  constraint payment_webhook_events_gateway_check check (gateway in ('razorpay', 'cashfree'))
);

-- Refund requests & completed refunds
create table if not exists public.payment_refunds (
  id uuid primary key default gen_random_uuid(),
  payment_id uuid not null references public.payments (id) on delete restrict,
  requested_by uuid references public.profiles (id) on delete set null,
  processed_by uuid references public.profiles (id) on delete set null,
  gateway text not null,
  gateway_refund_id text,
  amount_inr integer not null,
  currency text not null default 'INR',
  reason text not null,
  status text not null default 'requested',
  admin_notes text,
  requested_at timestamptz not null default now(),
  processed_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),

  constraint payment_refunds_gateway_check check (gateway in ('razorpay', 'cashfree')),
  constraint payment_refunds_amount_check check (amount_inr > 0),
  constraint payment_refunds_currency_check check (currency = 'INR'),
  constraint payment_refunds_status_check check (
    status in ('requested', 'approved', 'processing', 'processed', 'rejected', 'failed')
  )
);

drop trigger if exists trg_payment_refunds_updated_at on public.payment_refunds;
create trigger trg_payment_refunds_updated_at
  before update on public.payment_refunds
  for each row execute function public.set_updated_at();

-- Invoices (issued after verified payment)
create table if not exists public.payment_invoices (
  id uuid primary key default gen_random_uuid(),
  payment_id uuid not null unique references public.payments (id) on delete restrict,
  enrollment_id uuid not null references public.enrollments (id) on delete restrict,
  user_id uuid not null references public.profiles (id) on delete restrict,
  invoice_number text not null unique,
  billed_name text not null,
  billed_email text not null,
  subtotal_inr integer not null,
  tax_inr integer not null default 0,
  total_inr integer not null,
  currency text not null default 'INR',
  pdf_storage_path text,
  issued_at timestamptz not null default now(),
  created_at timestamptz not null default now(),

  constraint payment_invoices_amounts_check check (
    subtotal_inr >= 0 and tax_inr >= 0 and total_inr = subtotal_inr + tax_inr
  ),
  constraint payment_invoices_currency_check check (currency = 'INR')
);

-- Certificates (one per enrollment; unique public ID YX-YY-XXXX-XXXX)
create table if not exists public.certificates (
  id uuid primary key default gen_random_uuid(),
  certificate_id text not null unique,
  enrollment_id uuid not null unique references public.enrollments (id) on delete restrict,
  user_id uuid not null references public.profiles (id) on delete restrict,
  payment_id uuid not null references public.payments (id) on delete restrict,

  -- Snapshot fields preserve certificate integrity even if profile/domain names change later
  recipient_name text not null,
  domain_slug text not null,
  domain_name text not null,
  duration_days smallint not null,
  tier_name text not null,
  start_date date not null,
  end_date date not null,
  issue_date date not null,

  status text not null default 'issued',
  revoked_at timestamptz,
  revoked_date date,
  revoked_reason text,
  revoked_by uuid references public.profiles (id) on delete set null,

  pdf_storage_path text,
  issued_by uuid references public.profiles (id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),

  constraint certificates_id_format_check check (
    certificate_id ~ '^YX-[0-9]{2}-[2-9A-HJKMNP-Z]{4}-[2-9A-HJKMNP-Z]{4}$'
  ),
  constraint certificates_status_check check (status in ('issued', 'revoked')),
  constraint certificates_revocation_check check (
    (status = 'issued' and revoked_at is null)
    or (status = 'revoked' and revoked_at is not null)
  )
);

create index if not exists idx_certificates_user
  on public.certificates (user_id, created_at desc);

create index if not exists idx_certificates_lookup
  on public.certificates (upper(certificate_id));

drop trigger if exists trg_certificates_updated_at on public.certificates;
create trigger trg_certificates_updated_at
  before update on public.certificates
  for each row execute function public.set_updated_at();

-- Audit log of public certificate verification lookups
create table if not exists public.certificate_verifications (
  id uuid primary key default gen_random_uuid(),
  certificate_id text not null,
  certificate_record_id uuid references public.certificates (id) on delete set null,
  result_status text not null,
  verified_at timestamptz not null default now(),
  metadata jsonb not null default '{}'::jsonb,

  constraint certificate_verifications_status_check check (
    result_status in ('verified', 'revoked', 'not_found')
  )
);

create index if not exists idx_certificate_verifications_lookup
  on public.certificate_verifications (upper(certificate_id), verified_at desc);

-- PUBLIC RPC: Safe verification returning ONLY intended public certificate fields.
-- Exposes NO email, phone, user_id, payment_id, or private profile data.
create or replace function public.verify_certificate(p_certificate_id text)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_clean_id text;
  v_cert public.certificates%rowtype;
begin
  v_clean_id := upper(btrim(coalesce(p_certificate_id, '')));

  if v_clean_id = '' then
    return jsonb_build_object('status', 'not_found', 'id', v_clean_id);
  end if;

  select * into v_cert
  from public.certificates
  where upper(certificate_id) = v_clean_id
  limit 1;

  if not found then
    insert into public.certificate_verifications (certificate_id, result_status)
    values (v_clean_id, 'not_found');

    return jsonb_build_object('status', 'not_found', 'id', v_clean_id);
  end if;

  if v_cert.status = 'revoked' then
    insert into public.certificate_verifications (certificate_id, certificate_record_id, result_status)
    values (v_cert.certificate_id, v_cert.id, 'revoked');

    return jsonb_build_object(
      'status', 'revoked',
      'id', v_cert.certificate_id,
      'domain', v_cert.domain_name,
      'revokedDate', to_char(coalesce(v_cert.revoked_date, v_cert.revoked_at::date), 'DD Mon YYYY'),
      'reason', coalesce(v_cert.revoked_reason, 'Certificate has been revoked.')
    );
  end if;

  insert into public.certificate_verifications (certificate_id, certificate_record_id, result_status)
  values (v_cert.certificate_id, v_cert.id, 'verified');

  return jsonb_build_object(
    'status', 'verified',
    'certificate', jsonb_build_object(
      'id', v_cert.certificate_id,
      'recipientName', v_cert.recipient_name,
      'domain', v_cert.domain_name,
      'duration', v_cert.duration_days::text || ' days',
      'tier', v_cert.tier_name,
      'startDate', to_char(v_cert.start_date, 'DD Mon YYYY'),
      'endDate', to_char(v_cert.end_date, 'DD Mon YYYY'),
      'issueDate', to_char(v_cert.issue_date, 'DD Mon YYYY')
    )
  );
end;
$$;
