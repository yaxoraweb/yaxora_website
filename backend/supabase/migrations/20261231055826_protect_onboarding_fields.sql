create function public.protect_onboarding_fields()
returns trigger language plpgsql set search_path = public as $$
begin
  if coalesce(auth.role(), '') in ('anon','authenticated')
     and not public.is_admin(auth.uid()) then
    if tg_op = 'INSERT' then
      new.profile_completed := false;
      new.terms_accepted_at := null;
      new.privacy_policy_accepted_at := null;
    elsif new.profile_completed is distinct from old.profile_completed
       or new.terms_accepted_at is distinct from old.terms_accepted_at
       or new.privacy_policy_accepted_at
          is distinct from old.privacy_policy_accepted_at then
      raise exception 'This profile field cannot be changed by the student';
    end if;
  end if;
  return new;
end $$;
create trigger trg_protect_onboarding_fields
  before insert or update on public.profiles
  for each row execute function public.protect_onboarding_fields();
