import { expect, it } from 'vitest';
import { readFileSync } from 'node:fs';

it.each([
  ['app/page', 'games-map.webp'],
  ['app/page', 'club-map.webp'],
  ['app/features/page', 'booking-credits.webp'],
  ['components/marketing/OrganiserCarousel', 'manage-club.png'],
  ['components/marketing/OrganiserCarousel', 'play-setup.webp'],
  ['components/marketing/OrganiserCarousel', 'play-scoring.webp'],
  ['components/marketing/OrganiserCarousel', 'play-roster.webp'],
])('packages the screenshot used by %s: %s', (component, file) => {
  expect(readFileSync('src/' + component + '.tsx', 'utf8')).toContain(file);
  const bytes = readFileSync('public/images/app/' + file);
  expect(file.endsWith('.webp') ? bytes.toString('ascii', 8, 12) : bytes.toString('ascii', 1, 4))
    .toBe(file.endsWith('.webp') ? 'WEBP' : 'PNG');
});
