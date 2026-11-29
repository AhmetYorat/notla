begin;
create extension if not exists pgtap with schema extensions;
select plan(12);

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

select * from finish();
rollback;
