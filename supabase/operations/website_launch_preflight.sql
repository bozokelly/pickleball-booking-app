-- Read-only preflight. Separate release approval and verified backup required.
-- Accept exactly the existing legacy schema and function before applying
-- 20261215134248 alone. No registration data or credentials returned.
begin read only;
do $$
declare role_name text;
begin
  if (select array_agg(column_name::text order by ordinal_position)
      from information_schema.columns where table_schema='public' and table_name='website_waitlist_signups')
       is distinct from array['id','name','email','created_at','source','status']
     or md5(pg_get_functiondef('public.submit_website_waitlist(text,text,text,text)'::regprocedure))
         <> '22f4e7f8edbca97f86173e954a990c95'
     or to_regprocedure('public.submit_website_waitlist(text,text,text,text,text,boolean)') is not null
     or not has_function_privilege('service_role','public.submit_website_waitlist(text,text,text,text)','execute')
     or exists (select from pg_class where oid in ('public.website_waitlist_signups'::regclass,
       'public.website_waitlist_rate_limits'::regclass) and not relrowsecurity)
     or not exists (select from pg_constraint where conrelid='public.website_waitlist_signups'::regclass
       and contype='u' and pg_get_constraintdef(oid)='UNIQUE (email)')
  then raise exception 'unexpected waitlist baseline'; end if;
  foreach role_name in array array['anon','authenticated'] loop
    if has_table_privilege(role_name,'public.website_waitlist_signups','select,insert,update,delete')
       or has_table_privilege(role_name,'public.website_waitlist_rate_limits','select,insert,update,delete')
       or has_function_privilege(role_name,'public.submit_website_waitlist(text,text,text,text)','execute')
    then raise exception 'unexpected public access'; end if;
  end loop;
end $$;
rollback;
