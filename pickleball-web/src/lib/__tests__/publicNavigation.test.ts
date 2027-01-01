import { readFileSync } from 'node:fs';
import { expect, it } from 'vitest';

const read = (file: string) => readFileSync('src/' + file + '.tsx', 'utf8');

it.each(['app/page', 'app/features/page', 'app/support/page', 'app/waitlist/page', 'app/(legal)/LegalPage'])(
  '%s uses the shared public header', file => {
    const source = read(file);
    expect(source.match(/<PublicNav\b/g)).toHaveLength(1);
    expect(source).not.toContain('<header');
  },
);

it('keeps the homepage navigation targets available from other pages', () => {
  const home = read('app/page');
  const header = read('components/marketing/PublicSite').split('</header>')[0];
  for (const id of ['players', 'clubs', 'pricing', 'contact', 'download']) {
    expect(header).toContain(`'/#${id}'`);
    expect(home).toContain(`id="${id}"`);
  }
});
