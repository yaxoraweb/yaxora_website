-- Fix search_path for pgcrypto's gen_random_bytes() (installed in schema extensions on Supabase)
alter function public.create_enrollment_atomic(
  uuid, text, smallint, date, text, timestamptz, text
) set search_path = public, extensions;
