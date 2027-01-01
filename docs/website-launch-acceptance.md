# Website launch controls

## Wave 1 · 1 January 2027

Use #15 only. Earlier branch and schema instructions below are historical. Keep both main deployment holds and the Next.js build guard in place. The only permitted Preview ref for registration is `codex/retire-web-admin-fusion`. Scope WAITLIST_STAGING_SERVICE_ROLE_KEY to that protected branch only, with the Staging project URL and public key. Remove the obsolete branch binding once verified. Never supply the Production service key to Preview.

Local route tests cover the renamed ref, denied refs, project and host mismatch, consent, duplicate and dependency failure. The Staging service-role RPC accepted one synthetic signup, persisted launch-v1 consent, rejected missing consent and throttled the sixth attempt. Verify through the protected deployment as well. Check /support, /privacy, /terms, /account-deletion, /waitlist, both share paths and the retired admin paths. Confirm both store flags remain off. Do not infer missing tables from historical migration IDs. Verify the existing Production schema and permissions before any changes.

Require approval to merge #15 with publication held. Require separate approval to release the build and deployment guards, verify the approved revision and Production environment, and promote to the public domains. Keep delivery off for legacy registrations without consent. Confirm signups, public navigation and signed link associations after promotion. Roll back by restoring the previous verified deployment alias with retired endpoints blocked at the host. Freeze registrations if the former version cannot preserve consent, retain records and repair forward. Restore the publication holds before further changes. Do not revert schema or enable app distribution as part of this action.

## Historical candidate and protections

Web #8 builds on 63d10445 with the exact package.json and package-lock.json from #10 at a89e3d86, including #9 at 37249b20. Compare both files byte for byte before acceptance. No PR is merged by this integration. Review one combined diff. Keep the previous deployment pinned by native 33/25. The only authorised Preview branch is fix/club-sharing-certification. Require Vercel authentication and noindex. Do not promote a Preview to Production.

Pricing gate true and both prepared monthly display values verified on Staging and Production. The Production v2 live IDs are populated. Free allows 3 active games and 20 members, Starter 10 and 100, Pro unlimited. Payments depend on club setup and existing gates. Do not change pricing gates. Keep APPLE_STORE_VERIFIED and GOOGLE_PLAY_VERIFIED off until the actual store listings are verified. Set APPLE_APP_STORE_ID to the numeric listing ID and enable each verified flag separately in Production. Test the rendered destinations. Preview always uses the waitlist.

## Registration

Only the Staging project received the two migrations, individually via the CLI with exact dry runs. Verify SHA-256 before future deployment.

- 20260906235912_website_launch_waitlist.sql — 55cb51a71b0db76f0b2ea709adc7352963925babb2a77c2c63871a5041ad481c
- 20261215134248_website_launch_consent.sql — 1f95b5314d3addc650ee9806b79566e9522f924ebab073ec535c17f467e52998

The legacy function and records remain intact. New registrations record explicit launch-v1 consent, UTC time, server source and device. Legacy consent is unknown. A duplicate cannot overwrite an opt-out. For a verified withdrawal, set status to unsubscribed in the authoritative table, refresh the private report and confirm the contact disappears. Never send from a report. Recheck current authorisation, consent, requested platform and notification status against Supabase immediately before any separately approved future communication. No sender is enabled here.

Preview uses WAITLIST_STAGING_SERVICE_ROLE_KEY only. Production uses SUPABASE_SERVICE_ROLE_KEY only. Neither belongs in a public variable. Production has the original table and four-argument RPC. Before release, verify its exact schema, ledger, grants, function definition and backup. Apply only the consent migration after separate approval. Run supabase/tests/website_launch_consent.sql in a rollback transaction. Check service-role access, duplicate and rate-limit behaviour. Do not publish a client requiring the new contract first. On failure stop publication, keep records intact and repair forward. Do not drop columns or replay the original migration.

## Private reporting

Use only the owner’s private personal Drive spreadsheet named Book a Dink — Launch Waitlist. The previous club-owned template is retired. The worker validates the pinned owner digest and tab IDs before reading registrations. It grows the grid if needed in the same atomic write. Keep the sheet private until the dedicated worker is authorised.

The Production-only Node job in scripts/launch/sync.mjs is separate from registration. It replaces a bounded snapshot in one Sheets transaction, never appends. It checks access before reading data and stops on mixed sources, changing counts, unexpected rows or more than 10,000 records. Withdrawals and unconfirmed registrations retain counts without names or addresses. Empty snapshots clear stale data. Dates are UTC. The report is a replica and edits do not update Supabase.

1. In the approved Google Cloud project enable Sheets and Drive APIs. Create a dedicated service account without project roles. Give that identity editor access only to the owner’s launch spreadsheet. Keep General access Restricted, disable editor resharing and suppress share notifications. No other users. Confirm access before scheduling.
2. On one trusted private worker mount the service account JSON read-only from the secret manager. Set GOOGLE_APPLICATION_CREDENTIALS to the mount path. Inject WAITLIST_REPORT_SERVICE_ROLE_KEY for the dedicated Production project from its secret manager and WAITLIST_REPORT_ENV=production only after the Production schema approval. Never copy these into the browser, Preview or repository.
3. Run node --test scripts/launch/sync.test.mjs. Then run node scripts/launch/sync.mjs on a single scheduled worker every 15 minutes with overlapping runs disabled. Alert on a nonzero exit or a last sync older than 30 minutes. Retry by running the same command after recovery. The next run replaces stale rows. Stop scheduling before rotating secrets, changing sheet identity or extending the row limit. No contacts are exported in Staging.

## Staging links

Use a separate links-staging.bookadink.com host. Do not change the existing billing hostname. In an isolated hosting project with no Supabase credentials, serve only docs/staging-links/.well-known/apple-app-site-association and assetlinks.json as public application/json over HTTPS with HTTP 200, no redirects, cookies, bypass tokens or authentication for these two files only. Redirect only /games/<uuid> and /c/<uuid> to the corresponding path on the exact approved protected deployment, discard queries, return 404 otherwise, set noindex everywhere. Configure its assigned DNS record after domain approval. Verify both files externally before changing native hosts.

Apple operator must enable Associated Domains on com.bookadink.app.staging and obtain an updated development profile. Add only applinks:links-staging.bookadink.com in Staging. Android must use this host for both filters with verification enabled, keeping the auth host separate. Recheck the packaged certificate fingerprint against the manifest here. Replace the immutable Preview share host in both native generators, allowlists and tests together after host validation. Never point at a mutable Production alias. Keep the protected browser fallback. Rebuild, reinstall and verify QR, copy, WhatsApp, cold/warm navigation, both apps installed and neither installed. Verify Android domain state with adb shell pm get-app-links com.bookadink.app.staging and iOS Associated Domains diagnostics. Hold on any mismatch.

## Acceptance order

Review #9 and #10 provenance within #8, avoid duplicate landing commits. Require the corrected #305 and #302 acceptance, public projection #290 and consent contract in the destination before publishing the consumer. Verify all protected checks and prospective tree equality, approve phone and tablet visuals and retest any domain or profile delta. Confirm support and admin mailboxes through Workspace routing and inbox receipt before release. After separate publication approval, release the combined website, verify legal, callback, billing and association routes, then enable verified store buttons independently. Revert website deployment to the prior compatible build on a route regression. Preserve existing data and hold registration if consent collection is impaired.

Before a first refresh, run `node scripts/launch/sync.mjs --check` from the worker with the same secret mounts. The check verifies the dedicated service identity, owner and editor permissions, disabled editor resharing, active native Sheet, tab layout and Production consent column availability. It requests the source count via HEAD. It never writes a snapshot. Unknown switches fail closed. Do not replace a failed check with an owner login or a broader share. After a successful first refresh compare the Summary C13 UTC timestamp and totals with the source. Verify a withdrawn or unconfirmed row has no contact values. Stop the job and review stale snapshots if access changes or refresh fails.
