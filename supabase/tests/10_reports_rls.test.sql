-- Sahibi: Kişi D. reports RLS testleri.
-- Senaryo: öğrenci (s1), başka öğrenci (s2), admin (a). Bir ders, bir not.
begin;
create extension if not exists pgtap with schema extensions;
select plan(10);

-- ---- Hazırlık (postgres rolüyle, RLS'siz) ----
insert into auth.users (id, email) values
  ('11111111-1111-4111-8111-111111111111', 's1@ogr.bandirma.edu.tr'),
  ('22222222-2222-4222-8222-222222222222', 's2@ogr.bandirma.edu.tr'),
  ('aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa', 'a@ogr.bandirma.edu.tr');
insert into public.profiles (id, full_name, role) values
  ('11111111-1111-4111-8111-111111111111', 'Öğrenci Bir', 'user'),
  ('22222222-2222-4222-8222-222222222222', 'Öğrenci İki', 'user'),
  ('aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa', 'Yönetici', 'admin');
insert into public.notes (id, course_id, uploader_id, title, term, file_path, file_type, file_size, status)
values ('99999999-9999-4999-8999-999999999999',
        (select id from public.courses where code = 'YMM4123'),
        '22222222-2222-4222-8222-222222222222',
        'Test notu', '2026-Güz', 'notes/test.pdf', 'application/pdf', 1000, 'active');

-- s2'nin önceden açılmış bir raporu (s1 bunu görmemeli)
insert into public.reports (note_id, reporter_id, reason)
values ('99999999-9999-4999-8999-999999999999', '22222222-2222-4222-8222-222222222222', 'spam');

-- ---- Öğrenci s1 olarak ----
set local role authenticated;
set local request.jwt.claims = '{"sub":"11111111-1111-4111-8111-111111111111","role":"authenticated"}';

select lives_ok(
  $$insert into public.reports (note_id, reporter_id, reason)
    values ('99999999-9999-4999-8999-999999999999', '11111111-1111-4111-8111-111111111111', 'telif')$$,
  'öğrenci kendi adına rapor açabilir');

select throws_ok(
  $$insert into public.reports (note_id, reporter_id, reason)
    values ('99999999-9999-4999-8999-999999999999', '22222222-2222-4222-8222-222222222222', 'telif')$$,
  '42501', null,
  'öğrenci başkası adına rapor açamaz');

select throws_ok(
  $$insert into public.reports (note_id, reporter_id, reason, status)
    values ('99999999-9999-4999-8999-999999999999', '11111111-1111-4111-8111-111111111111', 'spam', 'resolved')$$,
  null, null,
  'öğrenci raporu "resolved" olarak açamaz (ya da ikinci kez raporlayamaz)');

select is(
  (select count(*)::int from public.reports),
  1, 'öğrenci sadece kendi raporunu görür (s2''nin raporu görünmez)');

update public.reports set status = 'resolved';
select is(
  (select count(*)::int from public.reports where status = 'resolved'),
  0, 'öğrenci raporun durumunu değiştiremez');

select is((select public.is_admin()), false, 'is_admin(): öğrenci için false');

-- ---- Admin olarak ----
set local request.jwt.claims = '{"sub":"aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa","role":"authenticated"}';

select is((select public.is_admin()), true, 'is_admin(): admin için true');

select is(
  (select count(*)::int from public.reports),
  2, 'admin tüm raporları görür');

update public.reports set status = 'resolved'
  where reporter_id = '22222222-2222-4222-8222-222222222222';
select is(
  (select status from public.reports where reporter_id = '22222222-2222-4222-8222-222222222222'),
  'resolved', 'admin raporu kapatabilir');

select throws_ok(
  $$update public.reports set reason = 'diger'$$,
  '42501', null,
  'admin bile raporun içeriğini (reason) değiştiremez');

select * from finish();
rollback;
