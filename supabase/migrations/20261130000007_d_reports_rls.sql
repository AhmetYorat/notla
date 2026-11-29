-- Sahibi: Kişi D (raporlar / admin).
-- reports tablosunun güvenlik kuralları (RLS) + ortak is_admin() yardımcısı.

-- ---------------------------------------------------------------------------
-- is_admin(): giriş yapan kullanıcı admin mi?
-- security definer: profiles'ın kendi RLS'ine takılmadan role'ü okur.
-- search_path sabit: definer fonksiyonlarda şema kaçırma saldırısını önler.
-- Diğer tablolar da kullanabilir (örn. C'nin notes "admin status değiştirir" kuralı).
-- ---------------------------------------------------------------------------
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.profiles
    where id = (select auth.uid()) and role = 'admin'
  );
$$;

revoke all on function public.is_admin() from public;
grant execute on function public.is_admin() to authenticated;

-- ---------------------------------------------------------------------------
-- reports kuralları
--   Öğrenci: sadece kendi adına, "open" durumunda rapor açar; sadece kendi
--            raporlarını görür; güncelleyemez, silemez.
--   Admin:   tüm raporları görür; sadece status'u değiştirebilir.
-- Aynı notu aynı kişi iki kez raporlayamaz: unique (note_id, reporter_id).
-- ---------------------------------------------------------------------------
create policy "reports: öğrenci kendi adına rapor açar"
  on public.reports for insert
  to authenticated
  with check (
    reporter_id = (select auth.uid())
    and status = 'open'
    and (details is null or char_length(details) <= 500)
  );

create policy "reports: kendi raporunu ya da admin hepsini görür"
  on public.reports for select
  to authenticated
  using (
    reporter_id = (select auth.uid())
    or (select public.is_admin())
  );

create policy "reports: sadece admin günceller"
  on public.reports for update
  to authenticated
  using ((select public.is_admin()))
  with check ((select public.is_admin()));

-- Admin bile sadece status'u değiştirebilsin (raporun içeriği kanıttır).
revoke update on public.reports from authenticated;
grant update (status) on public.reports to authenticated;

-- anon (giriş yapmamış) hiçbir şey yapamaz: policy'ler sadece authenticated için.
