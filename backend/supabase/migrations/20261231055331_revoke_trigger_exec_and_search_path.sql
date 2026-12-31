revoke execute on function public.handle_new_user()
  from public, anon, authenticated;
revoke execute on function public.prevent_profile_privilege_escalation()
  from public, anon, authenticated;
revoke execute on function public.require_age_and_consent()
  from public, anon, authenticated;
alter function public.set_updated_at() set search_path = '';
