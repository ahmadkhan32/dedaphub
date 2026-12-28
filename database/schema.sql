-- =============================================================================
-- DedaHub — Malaysia University Admission & Fee Portal
-- Supabase (PostgreSQL) Relational Schema
-- Brand Palette: Navy #222E68 | Gold #CCA847 | Off-white #F9F9F7
-- =============================================================================

create extension if not exists "pgcrypto";

-- 1. Universities (Public IPTA, Private IPTS, International Branch Campuses)
create table if not exists public.universities (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text unique not null,
  short_name text,
  university_type text not null check (university_type in ('public', 'private', 'branch_campus')),
  tier text check (tier in ('top_ranking', 'mid_budget', 'low_budget', 'research_university')),
  country text not null default 'Malaysia',
  city text not null,
  state text not null,
  address text,
  established_year integer,
  qs_ranking text,
  website text,
  official_fee_url text,
  email text,
  phone text,
  description text,
  highlights jsonb default '[]'::jsonb,
  logo_url text,
  verification_status text not null default 'estimated_range'
    check (verification_status in ('verified_official', 'estimated_range', 'pending_verification')),
  source_note text,
  is_featured boolean not null default false,
  is_published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 2. Campuses (multi-campus support, e.g., UCSI KL/Kuching, UTM JB/KL)
create table if not exists public.campuses (
  id uuid primary key default gen_random_uuid(),
  university_id uuid not null references public.universities(id) on delete cascade,
  name text not null,
  city text not null,
  state text not null,
  address text,
  is_main boolean not null default false,
  created_at timestamptz not null default now()
);

-- 3. Study Levels reference table (Foundation, Diploma, BS, Master's, PhD)
create table if not exists public.study_levels (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null check (slug in ('foundation', 'diploma', 'bachelor', 'masters', 'phd')),
  name text not null,
  typical_duration_months integer,
  summary text,
  sort_order integer not null default 0
);

-- 4. Courses / Discipline Areas
create table if not exists public.courses (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  name text not null,
  faculty_group text,
  description text,
  created_at timestamptz not null default now()
);

-- 5. Programmes (linked to a specific University + Study Level + Course Area)
create table if not exists public.programmes (
  id uuid primary key default gen_random_uuid(),
  university_id uuid not null references public.universities(id) on delete cascade,
  course_id uuid references public.courses(id) on delete set null,
  study_level text not null check (study_level in ('foundation', 'diploma', 'bachelor', 'masters', 'phd')),
  name text not null,
  slug text not null,
  faculty text,
  study_mode text not null default 'full_time' check (study_mode in ('full_time', 'part_time', 'research', 'coursework', 'mixed_mode')),
  duration_months integer,
  source_url text,
  credit_hours integer,
  description text,
  is_published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (university_id, slug)
);

-- Allow a published programme title and official source before duration is confirmed.
alter table public.programmes alter column duration_months drop not null;
alter table public.programmes add column if not exists source_url text;

-- 6. Fee Sources (audit trail for official fee schedules & publication dates)
create table if not exists public.fee_sources (
  id uuid primary key default gen_random_uuid(),
  university_id uuid references public.universities(id) on delete cascade,
  title text not null,
  source_url text not null,
  source_type text not null default 'official_university'
    check (source_type in ('official_university', 'emgs_official', 'mohe_mqa', 'secondary_reference')),
  publication_year text,
  retrieved_at timestamptz not null default now(),
  notes text
);

-- 7. Programme Fees — CRITICAL: separated by student_category ('international' vs 'malaysian')
create table if not exists public.programme_fees (
  id uuid primary key default gen_random_uuid(),
  programme_id uuid not null references public.programmes(id) on delete cascade,
  university_id uuid not null references public.universities(id) on delete cascade,
  fee_source_id uuid references public.fee_sources(id) on delete set null,
  student_category text not null check (student_category in ('international', 'malaysian')),
  tuition_fee_min numeric(12,2),
  tuition_fee_max numeric(12,2),
  registration_fee numeric(10,2) default 0,
  emgs_visa_fee numeric(10,2) default 0,
  caution_deposit numeric(10,2) default 0,
  sst_applicable boolean not null default false,
  sst_rate_percent numeric(4,2) default 0,
  currency text not null default 'MYR' check (currency in ('MYR', 'USD')),
  fee_period text not null default 'total_programme'
    check (fee_period in ('total_programme', 'per_year', 'per_semester')),
  intake text,
  academic_year text,
  source_url text,
  verified_at timestamptz,
  fee_status text not null default 'estimated_range'
    check (fee_status in ('verified_official', 'estimated_range', 'unverified')),
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 8. Admission Requirements
create table if not exists public.admission_requirements (
  id uuid primary key default gen_random_uuid(),
  programme_id uuid not null references public.programmes(id) on delete cascade,
  qualification text not null,
  minimum_grade text,
  english_requirement text,
  required_documents jsonb default '[]'::jsonb,
  additional_requirements jsonb default '{}'::jsonb,
  created_at timestamptz not null default now()
);

-- 9. Intakes
create table if not exists public.intakes (
  id uuid primary key default gen_random_uuid(),
  university_id uuid not null references public.universities(id) on delete cascade,
  study_level text check (study_level in ('foundation', 'diploma', 'bachelor', 'masters', 'phd', 'all')),
  intake_name text not null,
  start_month text not null,
  application_deadline date,
  status text not null default 'open' check (status in ('open', 'upcoming', 'closed')),
  created_at timestamptz not null default now()
);

-- 10. Scholarships
create table if not exists public.scholarships (
  id uuid primary key default gen_random_uuid(),
  university_id uuid references public.universities(id) on delete set null,
  name text not null,
  slug text unique not null,
  student_eligibility text not null default 'both' check (student_eligibility in ('international', 'malaysian', 'both')),
  study_levels jsonb default '[]'::jsonb,
  coverage text not null,
  criteria text,
  deadline_text text,
  source_url text,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

-- 11. Applications & Enquiries (public INSERT, admin-only SELECT/UPDATE/DELETE)
create table if not exists public.enquiries (
  id uuid primary key default gen_random_uuid(),
  enquiry_type text not null default 'counselling'
    check (enquiry_type in ('counselling', 'application', 'fee_quote', 'partner_agent', 'registration', 'contact')),
  full_name text not null,
  country text not null check (length(trim(country))>0),
  country_code varchar(2) not null check (country_code ~ '^[A-Z]{2}$'),
  dial_code varchar(4) check (dial_code ~ '^\+[1-9][0-9]{0,2}$'),
  email text,
  phone text,
  nationality text,
  preferred_level text check (preferred_level in ('foundation', 'diploma', 'bachelor', 'masters', 'phd')),
  preferred_university_id uuid references public.universities(id) on delete set null,
  preferred_university_name text,
  preferred_course text,
  preferred_intake text,
  student_category text default 'international' check (student_category in ('international', 'malaysian')),
  message text,
  status text not null default 'new' check (status in ('new', 'contacted', 'shortlisting', 'applied', 'visa_stage', 'closed')),
  created_at timestamptz not null default now()
);

-- 12. Testimonials
create table if not exists public.testimonials (
  id uuid primary key default gen_random_uuid(),
  student_name text not null,
  origin_country text,
  university_name text,
  programme_name text,
  quote text not null,
  is_published boolean not null default true,
  created_at timestamptz not null default now()
);

-- 13. Scraping Logs (auditable crawl history)
create table if not exists public.scraping_logs (
  id uuid primary key default gen_random_uuid(),
  target_url text not null,
  robots_status text,
  pages_discovered integer default 0,
  pages_processed integer default 0,
  successful_pages integer default 0,
  failed_pages integer default 0,
  duplicates_removed integer default 0,
  summary jsonb default '{}'::jsonb,
  executed_at timestamptz not null default now()
);

-- 14. Site Settings (mirrors WordPress Admin Dashboard Settings)
create table if not exists public.site_settings (
  key text primary key,
  value text,
  updated_at timestamptz not null default now()
);

-- Indexes for fast university/level/fee queries
create index if not exists idx_universities_type on public.universities(university_type);
create index if not exists idx_universities_slug on public.universities(slug);
create index if not exists idx_programmes_uni on public.programmes(university_id);
create index if not exists idx_programmes_level on public.programmes(study_level);
create index if not exists idx_fees_programme on public.programme_fees(programme_id);
create index if not exists idx_fees_university on public.programme_fees(university_id);
create index if not exists idx_fees_category on public.programme_fees(student_category);
create index if not exists idx_enquiries_status on public.enquiries(status);

-- Row Level Security (RLS)
alter table public.universities enable row level security;
alter table public.campuses enable row level security;
alter table public.study_levels enable row level security;
alter table public.courses enable row level security;
alter table public.programmes enable row level security;
alter table public.fee_sources enable row level security;
alter table public.programme_fees enable row level security;
alter table public.admission_requirements enable row level security;
alter table public.intakes enable row level security;
alter table public.scholarships enable row level security;
alter table public.enquiries enable row level security;
alter table public.testimonials enable row level security;
alter table public.scraping_logs enable row level security;
alter table public.site_settings enable row level security;

-- Public read policies for published academic catalog tables
create policy "Public read universities" on public.universities for select using (is_published = true);
create policy "Public read campuses" on public.campuses for select using (true);
create policy "Public read study_levels" on public.study_levels for select using (true);
create policy "Public read courses" on public.courses for select using (true);
create policy "Public read programmes" on public.programmes for select using (is_published = true);
create policy "Public read fee_sources" on public.fee_sources for select using (true);
create policy "Public read programme_fees" on public.programme_fees for select using (
  fee_status='verified_official' and verified_at <= now() and source_url like 'https://%'
  and academic_year ~ '^[0-9]{4}(/[0-9]{4})?$' and tuition_fee_min > 0 and tuition_fee_max >= tuition_fee_min
  and exists (select 1 from public.programmes p join public.universities u on u.id=p.university_id
              where p.id=programme_fees.programme_id and p.university_id=programme_fees.university_id
              and p.is_published and u.is_published)
);
create policy "Public read admission_requirements" on public.admission_requirements for select using (true);
create policy "Public read intakes" on public.intakes for select using (true);
create policy "Public read scholarships" on public.scholarships for select using (is_active = true);
create policy "Public read testimonials" on public.testimonials for select using (is_published = true);
create policy "Public read site_settings" on public.site_settings for select using (true);

-- Enquiries are private. Only server credentials may access submissions.
revoke all on public.enquiries from anon, authenticated;
grant insert, select, update, delete on public.enquiries to service_role;
create policy "Authenticated read scraping_logs" on public.scraping_logs for select using (auth.role() = 'authenticated' or auth.role() = 'service_role');
