-- Sahibi: Kişi D (raporlar / admin). Hafta 0: sadece kolonlar.
-- RLS açık, policy YOK. Policy'leri D yazar.

create table public.reports (
  id uuid primary key default gen_random_uuid(),
  note_id uuid not null references public.notes (id) on delete cascade,
  reporter_id uuid not null references public.profiles (id) on delete cascade,
  reason text not null check (reason in ('telif', 'yanlis_ders', 'uygunsuz', 'spam', 'diger')),
  details text,
  status text not null default 'open' check (status in ('open', 'resolved')),
  created_at timestamptz not null default now(),
  unique (note_id, reporter_id)
);

create index on public.reports (status, created_at);

alter table public.reports enable row level security;
