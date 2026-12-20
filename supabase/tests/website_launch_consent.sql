BEGIN;
DO $$
DECLARE
  r text;
BEGIN
  FOREACH r IN ARRAY ARRAY['anon','authenticated'] LOOP
    IF has_function_privilege(r,'public.submit_website_waitlist(text,text,text,text,text,boolean)','EXECUTE')
       OR has_function_privilege(r,'public.submit_website_waitlist(text,text,text,text)','EXECUTE')
       OR has_table_privilege(r,'public.website_waitlist_signups','SELECT,INSERT,UPDATE,DELETE')
       OR has_table_privilege(r,'public.website_waitlist_rate_limits','SELECT,INSERT,UPDATE,DELETE')
    THEN RAISE EXCEPTION 'public grant'; END IF;
  END LOOP;
END;
$$;
SET LOCAL ROLE service_role;
-- Simulate untouched legacy rows. No duplicate may upgrade unknown consent.
DO $$
DECLARE
  legacy_status text;
  address text;
BEGIN
  FOREACH legacy_status IN ARRAY ARRAY['pending','notified','unsubscribed'] LOOP
    address := gen_random_uuid()::text || '@example.invalid';
    INSERT INTO public.website_waitlist_signups(name,email,source,status)
      VALUES ('Legacy',address,'website',legacy_status);
    IF public.submit_website_waitlist('New name',upper(address),'website',
         repeat(replace(gen_random_uuid()::text,'-',''),2),'android',true) <> 'already_registered'
       OR NOT EXISTS (SELECT FROM public.website_waitlist_signups WHERE email=address
          AND name='Legacy' AND status=legacy_status AND device_preference IS NULL
          AND launch_consent_at IS NULL AND consent_version IS NULL)
    THEN RAISE EXCEPTION 'legacy row changed'; END IF;
  END LOOP;
END $$;
DO $$
DECLARE
  fingerprint text := replace(gen_random_uuid()::text,'-','') || replace(gen_random_uuid()::text,'-','');
  address text := gen_random_uuid()::text || '@example.invalid';
BEGIN
  BEGIN
    PERFORM public.submit_website_waitlist('QA',address,'staging_website',fingerprint,'both',false);
    RAISE EXCEPTION 'accepted missing consent';
  EXCEPTION WHEN invalid_parameter_value THEN NULL; END;
  BEGIN
    PERFORM public.submit_website_waitlist('QA',address,'staging_website',fingerprint,'bad',true);
    RAISE EXCEPTION 'accepted bad device';
  EXCEPTION WHEN invalid_parameter_value THEN NULL; END;
  IF public.submit_website_waitlist('QA',upper(address),'staging_website',fingerprint,'both',true) <> 'joined'
    THEN RAISE EXCEPTION 'insert failed'; END IF;
  IF NOT EXISTS (SELECT FROM public.website_waitlist_signups WHERE email=address AND name='QA'
    AND device_preference='both' AND launch_consent_at=created_at AND consent_version='launch-v1'
    AND status='pending' AND source='staging_website') THEN RAISE EXCEPTION 'incomplete row'; END IF;
  UPDATE public.website_waitlist_signups SET status='unsubscribed' WHERE email=address;
  FOR i IN 2..5 LOOP
    IF public.submit_website_waitlist('Other',address,'staging_website',fingerprint,'iphone',true) <> 'already_registered'
      THEN RAISE EXCEPTION 'duplicate'; END IF;
  END LOOP;
  IF NOT EXISTS (SELECT FROM public.website_waitlist_signups WHERE email=address AND name='QA'
    AND device_preference='both' AND status='unsubscribed') THEN RAISE EXCEPTION 'consent reset'; END IF;
  IF public.submit_website_waitlist('QA',address,'staging_website',fingerprint,'both',true) <> 'rate_limited'
    THEN RAISE EXCEPTION 'rate limit'; END IF;
END;
$$;
ROLLBACK;
