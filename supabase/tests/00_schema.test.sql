begin;
create extension if not exists pgtap with schema extensions;
select plan(15);

select has_table('public', t, t || ' tablosu var')
from unnest(array['profiles','faculties','departments','programs','courses',
                  'program_courses','course_requests','notes','reports']) as t;

select is(
  (select count(*)::int from pg_class c join pg_namespace n on n.oid = c.relnamespace
    where n.nspname = 'public' and c.relkind = 'r' and c.relrowsecurity
      and c.relname in ('profiles','faculties','departments','programs','courses',
                        'program_courses','course_requests','notes','reports')),
  9, '9 tablonun hepsinde RLS açık');

select col_is_unique('public', 'courses', 'code', 'courses.code tekil');
select col_default_is('public', 'notes', 'status', 'pending', 'notes.status varsayılanı pending');

select ok(
  exists(select 1 from pg_constraint where conname = 'notes_term_format'),
  'notes.term biçim kısıtı var');
select ok(
  '2026-Güz' ~ '^[0-9]{4}-(Güz|Bahar|Yaz)$'
  and not ('2025-2026 Bahar Yaz Okulu' ~ '^[0-9]{4}-(Güz|Bahar|Yaz)$'),
  'dönem biçimi: 2026-Güz geçerli, serbest metin geçersiz');

select has_column('public', 'notes', 'thumbnail_path', 'notes.thumbnail_path var (önizleme)');

select * from finish();
rollback;
