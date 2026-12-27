-- Apply once to an existing DedaHub Supabase project. Safe to rerun.
begin;
alter table public.enquiries
  alter column email drop not null, alter column phone drop not null, alter column nationality drop default,
  add column if not exists country text, add column if not exists country_code varchar(2),
  add column if not exists dial_code varchar(4),
  drop constraint if exists enquiries_enquiry_type_check,
  drop constraint if exists dh_country_check;
alter table public.enquiries
  add constraint enquiries_enquiry_type_check check (enquiry_type in ('counselling','application','contact','registration','fee_quote','partner_agent')),
  add constraint dh_country_check check (
    country is not null and length(trim(country))>0 and country_code is not null and country_code ~ '^[A-Z]{2}$'
    and (dial_code is null or dial_code ~ '^\+[1-9][0-9]{0,2}$')
  ) not valid;
-- Historical rows can have unknown origin. Never infer a country from nationality.
drop policy if exists "Public insert enquiries" on public.enquiries;
drop policy if exists "Authenticated manage enquiries" on public.enquiries;
alter table public.enquiries enable row level security;
revoke all on public.enquiries from anon, authenticated;
grant insert, select, update, delete on public.enquiries to service_role;
alter table public.programme_fees alter column academic_year drop default;
drop policy if exists "Public read programme_fees" on public.programme_fees;
create policy "Public read programme_fees" on public.programme_fees for select using (
  fee_status='verified_official' and verified_at <= now() and source_url like 'https://%'
  and academic_year ~ '^[0-9]{4}(/[0-9]{4})?$' and tuition_fee_min > 0 and tuition_fee_max >= tuition_fee_min
  and exists (select 1 from public.programmes p join public.universities u on u.id=p.university_id
              where p.id=programme_fees.programme_id and p.university_id=programme_fees.university_id
              and p.is_published and u.is_published)
);
commit;
