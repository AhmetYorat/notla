-- Sahibi: Kişi B (ders kataloğu). Hafta 0: sadece kolonlar.
-- RLS açık, policy YOK (policy'siz RLS = herkese kapalı). Policy'leri B kendi diliminde yazar.
-- course_requests.requested_by -> profiles FK'si, profiles sonra oluştuğu için
-- 20261130000002_a_profiles.sql içinde alter table ile eklenir.

create table public.faculties (
  id uuid primary key default gen_random_uuid(),
  name text not null
);

create table public.departments (
  id uuid primary key default gen_random_uuid(),
  faculty_id uuid not null references public.faculties (id) on delete cascade,
  name text not null
);

create table public.programs (
  id uuid primary key default gen_random_uuid(),
  department_id uuid not null references public.departments (id) on delete cascade,
  name text not null,
  level text not null check (level in ('onlisans', 'lisans'))
);

create table public.courses (
  id uuid primary key default gen_random_uuid(),
  code text not null unique check (code = upper(code)),
  name text not null
);

create table public.program_courses (
  program_id uuid not null references public.programs (id) on delete cascade,
  course_id uuid not null references public.courses (id) on delete cascade,
  semester smallint not null check (semester between 1 and 12),
  primary key (program_id, course_id)
);

create table public.course_requests (
  id uuid primary key default gen_random_uuid(),
  code text not null,
  name text not null,
  requested_by uuid not null, -- FK: a_profiles migration'ında eklenir
  status text not null default 'pending' check (status in ('pending', 'approved', 'rejected')),
  created_at timestamptz not null default now()
);

create index on public.departments (faculty_id);
create index on public.programs (department_id);
create index on public.program_courses (course_id);

alter table public.faculties enable row level security;
alter table public.departments enable row level security;
alter table public.programs enable row level security;
alter table public.courses enable row level security;
alter table public.program_courses enable row level security;
alter table public.course_requests enable row level security;
