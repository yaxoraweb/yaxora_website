-- Run ONLY AFTER the verify, contact and waitlist routes use the server (secret key) client.
begin;
revoke execute on function public.verify_certificate(text) from public, anon, authenticated;
grant execute on function public.verify_certificate(text) to service_role;
revoke insert on public.contact_messages, public.academy_waitlist from anon, authenticated;
commit;
