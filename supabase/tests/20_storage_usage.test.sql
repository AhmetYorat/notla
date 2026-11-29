-- Sahibi: Kişi D. admin_storage_usage() testleri.
-- Senaryo: öğrenci (s1), admin (a). Biri aktif biri gizli iki not.
begin;
create extension if not exists pgtap with schema extensions;
select plan(4);

-- ---- Hazırlık (postgres rolüyle, RLS'siz) ----
insert into auth.users (id, email) values
  ('11111111-1111-4111-8111-111111111111', 's1@ogr.bandirma.edu.tr'),
  ('aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa', 'a@ogr.bandirma.edu.tr');
insert into public.profiles (id, full_name, role) values
  ('11111111-1111-4111-8111-111111111111', 'Öğrenci Bir', 'user'),
  ('aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa', 'Yönetici', 'admin');
insert into public.notes (course_id, uploader_id, title, term, file_path, file_type, file_size, status)
values
  ((select id from public.courses where code = 'YMM4123'),
   '11111111-1111-4111-8111-111111111111',
   'Aktif not', '2026-Güz', 'notes/a.pdf', 'application/pdf', 1000, 'active'),
  ((select id from public.courses where code = 'YMM4123'),
   '11111111-1111-4111-8111-111111111111',
   'Gizli not', '2026-Güz', 'notes/b.pdf', 'application/pdf', 2500, 'hidden');

-- ---- Giriş yapmamış (anon) ----
set local role anon;
select throws_ok(
  $$select public.admin_storage_usage()$$,
  '42501', null,
  'giriş yapmamış kişi depolama kullanımını göremez');

-- ---- Öğrenci ----
set local role authenticated;
set local request.jwt.claims = '{"sub":"11111111-1111-4111-8111-111111111111","role":"authenticated"}';
select throws_ok(
  $$select public.admin_storage_usage()$$,
  '42501', null,
  'öğrenci depolama kullanımını göremez');

-- ---- Admin ----
set local request.jwt.claims = '{"sub":"aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa","role":"authenticated"}';
select lives_ok(
  $$select public.admin_storage_usage()$$,
  'admin depolama kullanımını görebilir');
select is(
  (select public.admin_storage_usage()),
  3500::bigint,
  'gizlenmiş notlar da sayılır (dosyaları R2''de durur)');

select * from finish();
rollback;
