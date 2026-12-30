import { describe, expect, it, vi } from 'vitest';
import { availableSpots, publicLookup, venueTime } from '../publicShare';
import { renderToStaticMarkup } from 'react-dom/server';
import Club from '../../app/club/[id]/page';
import Page, { generateMetadata } from '../../app/game/[id]/page';

const id = 'aaaaaaaa-bbbb-4ccc-8ddd-eeeeeeeeeeee';
const params = Promise.resolve({ id });
const { rpc, from } = vi.hoisted(() => ({ rpc: vi.fn(), from: vi.fn() }));
vi.mock('@/lib/supabaseServerPublic', () => ({ createPublicServerSupabase: () => ({ rpc, from }) }));

describe('public game projection', () => {
  it('shares the venue date and authoritative capacity with preview metadata', async () => {
    const data = { id, title: 'Social', date_time: '2026-06-01T16:30:00Z', game_format: 'open_play',
      club_name: 'Court', timezone: 'Australia/Perth', spots_remaining: 0 };
    rpc.mockReturnValue({ maybeSingle: async () => ({ data, error: null }) });
    const html = renderToStaticMarkup(await Page({ params }));
    const meta = await generateMetadata({ params });
    const time = venueTime(data.date_time, data.timezone)!;
    expect(time).toMatch(/2 June? 2026/);
    expect(html).toContain(time);
    expect(meta.description).toContain(time);
    expect(html).toContain('Spots remaining: 0');
    expect(html).toContain('Fully booked');
    expect(rpc).toHaveBeenCalledWith('public_game_summary', { p_game_id: id });
  });
  it('distinguishes absent rows from outages without exposing provider errors', async () => {
    for (const error of [null, { message: 'internal detail' }]) {
      rpc.mockReturnValue({ maybeSingle: async () => ({ data: null, error }) });
      const html = renderToStaticMarkup(await Page({ params }));
      expect(html.includes('Try again')).toBe(!!error);
      expect(html).not.toContain('internal detail');
      expect(html).not.toContain('Spots remaining');
      expect((await generateMetadata({ params })).title).toBe('Game — Book a Dink');
    }
  });
  it('never queries malformed links', async () => {
    const load = vi.fn();
    expect(await publicLookup('bad', load)).toEqual({ data: null, retry: false });
    expect(load).not.toHaveBeenCalled();
  });
  it('preserves unknown availability', () => {
    for (const n of [undefined, null, -1, 1.1, '3']) expect(availableSpots(n)).toBeNull();
  });
  it('converts across the Sydney spring transition and rejects ambiguous times', () => {
    expect(venueTime('2026-10-03T15:30:00Z', 'Australia/Sydney')).toContain('1:30');
    expect(venueTime('2026-10-03T16:30:00Z', 'Australia/Sydney')).toContain('3:30');
    expect(venueTime('2026-10-03T16:30:00Z', 'bad')).toBeNull();
    expect(venueTime('2026-10-03T16:30:00', 'Australia/Perth')).toBeNull();
    expect(venueTime('2026-10-03T16:30:00Z', null)).toBeNull();
  });
});

it('shows retry on failed club reads and avoids member counts for missing clubs', async () => {
  rpc.mockClear();
  for (const error of [null, { message: 'internal detail' }]) {
    const query = {
      select: () => query, eq: () => query, is: () => query,
      order: () => query, limit: () => query,
      maybeSingle: async () => ({ data: null, error }),
    };
    from.mockReturnValue(query);
    const html = renderToStaticMarkup(await Club({ params }));
    expect(html.includes('Try again')).toBe(!!error);
    expect(html).not.toContain('internal detail');
  }
  expect(rpc).not.toHaveBeenCalled();
});
it('keeps protected Preview destinations, metadata and app handoff isolated', async () => {
  vi.stubEnv('VERCEL_ENV', 'preview');
  vi.stubEnv('VERCEL_URL', 'isolated.vercel.app');
  vi.stubEnv('NEXT_PUBLIC_APPLE_APP_STORE_ID', '1234');
  vi.stubEnv('NEXT_PUBLIC_SUPABASE_URL', 'https://other.supabase.co');
  try {
    rpc.mockClear();
    expect(renderToStaticMarkup(await Page({ params }))).toContain('Try again');
    expect(rpc).not.toHaveBeenCalled();
    vi.stubEnv('NEXT_PUBLIC_SUPABASE_URL', 'https://komwltpztncxkfihxlfk.supabase.co');
    const data = { id, title: 'Night', name: 'Club', club_name: 'Club', game_format: 'open_play', spots_remaining: 1 };
    rpc.mockReturnValue({ maybeSingle: async () => ({ data, error: null }) });
    const query = { select: vi.fn().mockReturnThis(), eq: vi.fn().mockReturnThis(),
      is: vi.fn().mockReturnThis(), order: vi.fn().mockReturnThis(), limit: vi.fn().mockReturnThis(),
      maybeSingle: async () => ({ data, error: null }) };
    from.mockReturnValue(query);
    for (const [kind, component] of [['game', Page], ['club', Club]] as const) {
      const html = renderToStaticMarkup(await component({ params }));
      expect(html).toContain('bookadink-staging://' + kind + '/' + id);
      expect(html).not.toMatch(/bookadink:\/\/|apps\.apple\.com|play\.google\.com/);
    }
    const meta = await generateMetadata({ params });
    expect(meta.openGraph?.url).toBe('https://isolated.vercel.app/games/' + id);
    expect(meta.other).toBeUndefined();
    const canonical = await import('../../app/c/[id]/page');
    const club = await canonical.generateMetadata({ params });
    expect(club.alternates?.canonical).toBe('https://isolated.vercel.app/c/' + id);
    expect(club.other).toBeUndefined();
  } finally {
    vi.unstubAllEnvs();
  }
});

it('matches native Production QR destinations in share and smart banner metadata', async () => {
  vi.stubEnv('VERCEL_ENV', 'production');
  vi.stubEnv('NEXT_PUBLIC_SUPABASE_URL', 'https://production.invalid');
  vi.stubEnv('NEXT_PUBLIC_APPLE_APP_STORE_ID', '1234');
  vi.stubEnv('APPLE_STORE_VERIFIED', 'true');
  try {
    const club = await import('../../app/c/[id]/page');
    const game = await import('../../app/games/[id]/page');
    for (const [path, page] of [['c', club], ['games', game]] as const) {
      const url = 'https://www.bookadink.com/' + path + '/' + id;
      const meta = await page.generateMetadata({ params });
      expect(meta.openGraph?.url).toBe(url);
      expect(meta.alternates?.canonical).toBe(url);
      expect(meta.other?.['apple-itunes-app']).toBe('app-id=1234, app-argument=' + url);
    }
  } finally {
    vi.unstubAllEnvs();
  }
});
