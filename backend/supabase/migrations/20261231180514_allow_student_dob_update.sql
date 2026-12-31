-- Allow students to update their date_of_birth directly from their profile
-- while keeping parental_consent_confirmed, student_code, and direct email writes protected.
-- Recomputes is_under_18 whenever date_of_birth is present.

create or replace function public.protect_profile_fields()
returns trigger language plpgsql set search_path = public as $$
begin
  if coalesce(auth.role(), '') in ('anon','authenticated')
     and not public.is_admin(auth.uid()) then
    if tg_op = 'INSERT' then
      new.parental_consent_confirmed := false;
      new.student_code := null;
    elsif new.parental_consent_confirmed is distinct from old.parental_consent_confirmed
       or new.student_code is distinct from old.student_code
       or new.email is distinct from old.email
       or (new.date_of_birth is null and new.is_under_18 is distinct from old.is_under_18) then
      raise exception 'This profile field cannot be changed by the student';
    end if;
  end if;
  if new.date_of_birth is not null then
    new.is_under_18 := new.date_of_birth > (current_date - interval '18 years');
  end if;
  return new;
end $$;
