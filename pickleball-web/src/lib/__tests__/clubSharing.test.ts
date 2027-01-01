import { describe, expect, it, vi, afterEach } from 'vitest';
import { readFileSync } from 'node:fs';
import { getClubUniversalLink } from '../publicAppMeta';

describe('club sharing', () => {
  afterEach(() => vi.unstubAllEnvs());
  it('uses the production canonical URL', () => {
    vi.stubEnv('VERCEL_ENV', 'production');
    expect(getClubUniversalLink('aaaaaaaa-bbbb-4ccc-8ddd-eeeeeeeeeeee'))
      .toBe('https://www.bookadink.com/c/aaaaaaaa-bbbb-4ccc-8ddd-eeeeeeeeeeee');
  });
  it('offers app opening and both store destinations without creating membership', () => {
    const page = readFileSync('src/app/club/[id]/page.tsx', 'utf8');
    expect(page).toContain('bookadink://club/');
    expect(page).toContain('href={appUrl}');
    expect(page).toContain('href={appStoreUrl}');
    expect(page).toContain('href={googlePlayUrl}');
    expect(page).not.toContain('request_membership');
  });
});

it('serves canonical game shares and preserves Apple association paths', () => {
  expect(readFileSync('src/app/games/[id]/page.tsx', 'utf8')).toContain("from '../../game/[id]/page'");
  const association = JSON.parse(readFileSync('public/.well-known/apple-app-site-association', 'utf8'));
  expect(association.applinks.details[0].components.map((entry: Record<string, string>) => entry['/']))
    .toEqual(expect.arrayContaining(['/c/*', '/club/*', '/games/*', '/game/*']));
});
