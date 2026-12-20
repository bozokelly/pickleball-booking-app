import { expect, it, vi } from 'vitest';
import { NextRequest } from 'next/server';
import { POST } from '@/app/api/admin/account-deletion/[id]/process/route';
import { accountDeletionSections, privacySections, termsSections } from '@/app/(legal)/legalContent';

const mocks = vi.hoisted(() => ({
  auth: vi.fn(), from: vi.fn(), insert: vi.fn(), maybeSingle: vi.fn(),
}));
vi.mock('@/lib/adminAccess', () => ({ requireBusinessAdmin: mocks.auth }));
vi.mock('@/lib/supabaseAdmin', () => ({ createSupabaseAdminClient: () => ({ from: mocks.from }) }));

const submit = () => POST(new NextRequest('http://localhost/admin', {
  method: 'POST', body: new FormData(),
}), { params: Promise.resolve({ id: '12345678-1234-4123-8123-123456789012' }) });

it('keeps support read-only', async () => {
  mocks.auth.mockResolvedValue({ allowed: true, role: 'support' });
  expect((await submit()).headers.get('location')).toContain('support_read_only');
  expect(mocks.from).not.toHaveBeenCalled();
});

it.each([null, {}, { status: 'completed' }, { status: 'pending' }])('never reports a review as deletion for %j', async data => {
  mocks.auth.mockResolvedValue({ allowed: true, role: 'ops', userId: 'operator' });
  mocks.insert.mockResolvedValue({ error: null });
  mocks.maybeSingle.mockResolvedValue({ data, error: null });
  const query = { ...mocks, update: vi.fn().mockReturnThis(), eq: vi.fn().mockReturnThis(),
    in: vi.fn().mockReturnThis(), select: vi.fn().mockReturnThis() };
  mocks.from.mockReturnValue(query);
  const response = await submit();
  expect(query.update).toHaveBeenCalledWith({ reviewed_by: 'operator' });
  expect(query.in).toHaveBeenCalledWith('status', ['pending', 'requires_admin_review']);
  expect(response.headers.get('location')).toContain(data?.status === 'pending' ? 'deletionAction=reviewed' : 'deletionAction=review_failed');
});

it('discloses reuse delay, residual content, launch purpose and rights', () => {
  const deletion = accountDeletionSections.flatMap(s => s.body).join(' ');
  expect(deletion).toContain('at least 14 days');
  expect(deletion).toContain('can remain identifiable');
  expect(deletion).toContain('removes your reviews');
  expect(deletion).toContain('support@bookadink.com');
  expect(JSON.stringify(privacySections)).toContain('plan to use a restricted Google Sheets');
  expect(JSON.stringify(termsSections)).toContain('Australian Consumer Law');
});

it('uses scoped contacts and disambiguates the player from a booking partner', async () => {
  const { readFileSync } = await import('node:fs');
  for (const file of ['components/game/ParticipantList.tsx','app/dashboard/admin/schedule-game/[id]/page.tsx']) {
    expect(readFileSync('src/' + file,'utf8')).toContain('profile:player_profiles!bookings_user_id_fkey(');
  }
  for (const file of ['stores/membershipStore.ts','app/dashboard/game/[id]/page.tsx']) {
    expect(readFileSync('src/' + file,'utf8')).toContain('profile:member_contact(');
  }
  expect(readFileSync('src/stores/clubMessageStore.ts','utf8')).not.toContain('avatar_url, email');
});
