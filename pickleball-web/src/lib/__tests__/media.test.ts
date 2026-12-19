import { expect, it } from 'vitest';
import { clubArtwork, externalLink } from '../media';

it('allows only user-initiated web destinations', () => {
  for (const url of ['javascript:alert(1)', 'file:///tmp', 'data:image/svg+xml', 'https://a@b/', 'bookadink://login', '//example.org']) {
    expect(externalLink(url)).toBeNull();
  }
  expect(externalLink('https://example.org')).toBe('https://example.org/');
});
it('limits sharing metadata to project artwork', () => {
  const origin = 'https://fixture.supabase.co';
  const url = origin + '/storage/v1/object/public/club-images/club-avatars/test.jpg';
  expect(clubArtwork(url, origin)).toBe(url);
  expect(clubArtwork(url.replace('fixture', 'other'), origin)).toBeNull();
  expect(clubArtwork(url.replace('club-images', 'feed-images'), origin)).toBeNull();
});
