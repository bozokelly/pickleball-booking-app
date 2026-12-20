import { afterEach, expect, it, vi } from 'vitest';
import { getAppStoreUrl, getGooglePlayUrl } from '../publicAppMeta';
import { POST } from '../../app/api/waitlist/route';

const { rpc } = vi.hoisted(() => ({ rpc: vi.fn() }));
vi.mock('@supabase/supabase-js', () => ({ createClient: () => ({ rpc }) }));
const body = { name: 'Test', email: 'TEST@example.invalid', device: 'both', consent: true };
const submit = (data: object) => POST(new Request('https://qa.vercel.app/api/waitlist', {
  method: 'POST', headers: { 'Content-Type': 'application/json', host: 'qa.vercel.app' }, body: JSON.stringify(data),
}));
function preview() {
  vi.stubEnv('VERCEL_ENV','preview');
  vi.stubEnv('VERCEL_URL','qa.vercel.app');
  vi.stubEnv('VERCEL_GIT_COMMIT_REF','fix/club-sharing-certification');
  vi.stubEnv('NEXT_PUBLIC_SUPABASE_URL','https://komwltpztncxkfihxlfk.supabase.co');
  vi.stubEnv('WAITLIST_STAGING_SERVICE_ROLE_KEY','synthetic');
}
afterEach(() => { vi.unstubAllEnvs(); vi.resetAllMocks(); });
it('keeps both platforms on the waitlist until independently enabled', () => {
  preview();
  vi.stubEnv('APPLE_STORE_VERIFIED','true');
  vi.stubEnv('GOOGLE_PLAY_VERIFIED','true');
  vi.stubEnv('NEXT_PUBLIC_APPLE_APP_STORE_ID','123456');
  expect(getAppStoreUrl()).toBe('/waitlist?device=iphone');
  expect(getGooglePlayUrl()).toBe('/waitlist?device=android');
  vi.stubEnv('VERCEL_ENV','production');
  vi.stubEnv('GOOGLE_PLAY_VERIFIED','false');
  expect(getAppStoreUrl()).toContain('apps.apple.com/app/id123456');
  expect(getGooglePlayUrl()).toContain('/waitlist');
  vi.stubEnv('APPLE_STORE_VERIFIED','false');
  vi.stubEnv('GOOGLE_PLAY_VERIFIED','true');
  expect(getAppStoreUrl()).toContain('/waitlist');
  expect(getGooglePlayUrl()).toBe('https://play.google.com/store/apps/details?id=com.bookadink.app');
});
it.each([{ consent: false },{ consent: 'true' },{ device: 'windows' },{ device: null }])('requires explicit preferences', async invalid => {
  expect((await submit({...body,...invalid})).status).toBe(400);
  expect(rpc).not.toHaveBeenCalled();
});
it.each(['joined','already_registered','rate_limited'])('maps %s without trusting client source', async result => {
  preview();
  rpc.mockResolvedValue({ data: result });
  const res = await submit({...body,source:'website'});
  expect(res.status).toBe(result === 'rate_limited' ? 429 : 200);
  expect(rpc).toHaveBeenCalledWith('submit_website_waitlist', expect.objectContaining({
    p_email:'test@example.invalid', p_source:'staging_website', p_consent:true, p_device:'both',
    p_request_fingerprint: expect.stringMatching(/^[0-9a-f]{64}$/)
  }));
});
it('rejects mixed environments and never falls back to Production credentials', async () => {
  preview();
  vi.stubEnv('SUPABASE_SERVICE_ROLE_KEY','synthetic-other');
  vi.stubEnv('WAITLIST_STAGING_SERVICE_ROLE_KEY','');
  expect((await submit(body)).status).toBe(503);
  preview();
  vi.stubEnv('NEXT_PUBLIC_SUPABASE_URL','https://vdhwptzngjguluxcbzsi.supabase.co');
  expect((await submit(body)).status).toBe(503);
  expect(rpc).not.toHaveBeenCalled();
});
