-- Good Shepherd Nursery and Primary School (BonBerge)
-- Supabase PostgreSQL Schema & Storage Buckets
-- Run this SQL in your Supabase project SQL Editor.

-- 1. News & Announcements
create table if not exists public.news (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  category text not null default 'Announcements',
  content text not null,
  image_url text,
  created_at timestamptz not null default now()
);

-- 2. Events & 3-Term Calendar
create table if not exists public.events (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  event_date date not null,
  event_time text,
  term text not null default 'Term 1' check (term in ('Term 1', 'Term 2', 'Term 3')),
  description text,
  created_at timestamptz not null default now()
);

-- 3. Campus Photo Gallery
create table if not exists public.gallery (
  id uuid primary key default gen_random_uuid(),
  album text not null default 'Campus Life',
  caption text,
  image_url text not null,
  created_at timestamptz not null default now()
);

-- 4. Online Admissions (New Beginners & SDMS Transfers)
create table if not exists public.admissions (
  id uuid primary key default gen_random_uuid(),
  applicant_type text not null check (applicant_type in ('new', 'transfer')),
  student_name text not null,
  date_of_birth date not null,
  grade_applying text not null,
  sdms_code text,
  previous_school text,
  last_grade text,
  parent_name text not null,
  parent_phone text not null,
  parent_email text,
  document_url text,
  privacy_consent boolean not null default false,
  created_at timestamptz not null default now()
);

-- 5. Parent & General Inquiries
create table if not exists public.inquiries (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  phone text,
  email text,
  inquiry_type text not null default 'General Inquiry',
  message text not null,
  created_at timestamptz not null default now()
);

-- 6. Multilingual Site Content (Mission, Vision, Core Values, Logo, Contact, PDFs)
create table if not exists public.site_content (
  key text primary key,
  value_en text not null default '',
  value_rw text not null default '',
  value_sw text not null default '',
  value_fr text not null default '',
  updated_at timestamptz not null default now()
);

-- 7. Verified Testimonials (only published records displayed publicly)
create table if not exists public.testimonials (
  id uuid primary key default gen_random_uuid(),
  author_name text not null,
  role text not null,
  quote text not null,
  is_published boolean not null default false,
  created_at timestamptz not null default now()
);

-- Storage Buckets
insert into storage.buckets (id, name, public)
values ('school-media', 'school-media', true)
on conflict (id) do nothing;

insert into storage.buckets (id, name, public)
values ('admissions-docs', 'admissions-docs', false)
on conflict (id) do nothing;

-- Basic Row Level Security (customize for your Supabase Auth roles in production)
alter table public.news enable row level security;
alter table public.events enable row level security;
alter table public.gallery enable row level security;
alter table public.admissions enable row level security;
alter table public.inquiries enable row level security;
alter table public.site_content enable row level security;
alter table public.testimonials enable row level security;

create policy "Public read news" on public.news for select using (true);
create policy "Public read events" on public.events for select using (true);
create policy "Public read gallery" on public.gallery for select using (true);
create policy "Public read site_content" on public.site_content for select using (true);
create policy "Public read published testimonials" on public.testimonials for select using (is_published = true);

create policy "Public insert admissions" on public.admissions for insert with check (privacy_consent = true);
create policy "Public insert inquiries" on public.inquiries for insert with check (true);
