import { expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { accountDeletionSections, privacySections, termsSections } from '@/app/(legal)/legalContent';

it('discloses reuse delay, residual content, launch purpose and rights', () => {
  const deletion = accountDeletionSections.flatMap(s => s.body).join(' ');
  expect(deletion).toContain('at least 14 days');
  expect(deletion).toContain('can remain identifiable');
  expect(deletion).toContain('removes your reviews');
  expect(deletion).toContain('support@bookadink.com');
  expect(JSON.stringify(privacySections)).toContain('plan to use a restricted Google Sheets');
  expect(JSON.stringify(termsSections)).toContain('Australian Consumer Law');
});

it('uses scoped contacts and disambiguates the player from a booking partner', () => {
  expect(readFileSync('src/components/game/ParticipantList.tsx','utf8')).toContain('profile:player_profiles!bookings_user_id_fkey(');
  for (const file of ['stores/membershipStore.ts','app/dashboard/game/[id]/page.tsx']) {
    expect(readFileSync('src/' + file,'utf8')).toContain('profile:member_contact(');
  }
  expect(readFileSync('src/stores/clubMessageStore.ts','utf8')).not.toContain('avatar_url, email');
});
