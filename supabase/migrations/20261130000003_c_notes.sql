-- Sahibi: Kişi C (notlar). Hafta 0: sadece kolonlar.
-- RLS açık, policy YOK. Policy'leri C yazar (admin'in status güncellemesi dahil).

create table public.notes (
  id uuid primary key default gen_random_uuid(),
  course_id uuid not null references public.courses (id),
  -- TODO(§13): hesap silinince notlar kararı açık
  uploader_id uuid not null references public.profiles (id) on delete cascade,
  title text not null check (char_length(title) between 3 and 150),
  description text,
  term text not null, -- örn. "2026-Güz"
  instructor text,
  file_path text not null unique,
  file_type text not null check (file_type in ('application/pdf', 'image/jpeg', 'image/png')),
  file_size bigint not null check (file_size > 0 and file_size <= 20971520),
  status text not null default 'pending' check (status in ('pending', 'active', 'hidden')),
  created_at timestamptz not null default now()
);

-- Ders sayfası listesi
create index notes_course_active_idx on public.notes (course_id, created_at desc)
  where status = 'active';
-- Günlük yükleme sınırı sayımı
create index notes_uploader_created_idx on public.notes (uploader_id, created_at);

alter table public.notes enable row level security;
