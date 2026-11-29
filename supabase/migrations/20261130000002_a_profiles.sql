-- Sahibi: Kişi A (kimlik / profil). Hafta 0: sadece kolonlar.
-- RLS açık, policy YOK. Policy'leri ve role kilidi trigger'ını A yazar.

create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  -- İlk girişte profil ekranında doldurulur; o zamana kadar null.
  full_name text check (full_name is null or char_length(full_name) between 2 and 100),
  program_id uuid references public.programs (id) on delete set null,
  role text not null default 'user' check (role in ('user', 'admin')),
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

-- B'nin course_requests tablosu için FK (profiles burada oluştuğu için burada eklenir).
alter table public.course_requests
  add constraint course_requests_requested_by_fkey
  foreign key (requested_by) references public.profiles (id) on delete cascade;

create index on public.course_requests (requested_by);
