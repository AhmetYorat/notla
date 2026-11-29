-- Sahibi: Kişi D (admin paneli).
-- /admin depolama göstergesi: notların toplam dosya boyutu (bayt).
--
-- R2'nin kendi kullanım API'si yerine notes.file_size toplamı kullanılır:
-- R2 bağlanmadan çalışır ve her yükleme zaten bu tabloya yazılır. Gizlenmiş
-- (hidden) notlar da sayılır, çünkü dosyaları R2'de durmaya devam eder.
-- Önizleme görselleri sayılmaz (küçük); gösterge bu yüzden "yaklaşık" der.
--
-- security definer: notes tablosunun RLS kuralları (C'nin) admin'e her satırı
-- açmasa bile toplamı okuyabilsin. Sadece admin çağırabilir; tek tek satır
-- değil, sadece toplam döner.
create or replace function public.admin_storage_usage()
returns bigint
language plpgsql
stable
security definer
set search_path = ''
as $$
begin
  if not public.is_admin() then
    raise exception 'Sadece yöneticiler görebilir' using errcode = '42501';
  end if;
  return (select coalesce(sum(file_size), 0)::bigint from public.notes);
end;
$$;

revoke all on function public.admin_storage_usage() from public;
grant execute on function public.admin_storage_usage() to authenticated;
