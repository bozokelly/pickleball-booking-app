-- Keep existing rows and their notification status. Never infer consent.
SET LOCAL lock_timeout = '2s';
SET LOCAL statement_timeout = '30s';

ALTER TABLE public.website_waitlist_signups
  ADD COLUMN device_preference text CHECK (device_preference IN ('iphone','android','both')),
  ADD COLUMN launch_consent_at timestamptz,
  ADD COLUMN consent_version text,
  ADD CONSTRAINT website_launch_consent_complete CHECK (
    launch_consent_at IS NULL OR
    (device_preference IS NOT NULL AND consent_version IS NOT DISTINCT FROM 'launch-v1')
  );

-- Calls from earlier clients remain compatible. Only the transaction which
-- inserted this address may attach consent. Duplicate calls cannot opt it back in.
CREATE FUNCTION public.submit_website_waitlist(
  p_name text, p_email text, p_source text, p_request_fingerprint text,
  p_device text, p_consent boolean
) RETURNS text LANGUAGE plpgsql SECURITY INVOKER SET search_path = '' AS $$
DECLARE
  outcome text;
BEGIN
  IF p_consent IS NOT TRUE OR p_device IS NULL OR p_device NOT IN ('iphone','android','both')
    OR p_source IS NULL OR p_source NOT IN ('website','staging_website') THEN
    RAISE EXCEPTION 'invalid_launch_preferences' USING ERRCODE = '22023';
  END IF;

  outcome := public.submit_website_waitlist(p_name,p_email,p_source,p_request_fingerprint);
  IF outcome = 'joined' THEN
    UPDATE public.website_waitlist_signups
       SET device_preference = p_device, launch_consent_at = created_at, consent_version = 'launch-v1'
     WHERE email = lower(btrim(p_email)) AND status = 'pending' AND launch_consent_at IS NULL;
    IF NOT FOUND THEN RAISE EXCEPTION 'registration_incomplete'; END IF;
  END IF;
  RETURN outcome;
END;
$$;

REVOKE ALL ON FUNCTION public.submit_website_waitlist(text,text,text,text,text,boolean)
  FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.submit_website_waitlist(text,text,text,text,text,boolean)
  TO service_role;
NOTIFY pgrst, 'reload schema';
