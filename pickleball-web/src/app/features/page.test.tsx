import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import Home from '../page';
import Features, { metadata } from './page';

describe('Public features page', () => {
  it('links to the dedicated route from both the header and footer', () => {
    for (const page of [<Home key="home" />, <Features key="features" />]) {
      const html = renderToStaticMarkup(page);
      expect(html.match(/<nav.*?<\/nav>/)?.[0]).toContain('href="/features"');
      expect(html.match(/<footer.*?<\/footer>/)?.[0]).toContain('href="/features"');
      expect(html).toContain('href="/#pricing"');
    }
    expect(metadata.alternates?.canonical).toBe('https://www.bookadink.com/features');
    expect(metadata.openGraph?.url).toBe('https://www.bookadink.com/features');
  });

  it('routes all public enquiries to the support inbox', () => {
    for (const page of [<Home key="home" />, <Features key="features" />]) {
      const html = renderToStaticMarkup(page);
      expect(html).toContain('>support@bookadink.com</a>');
      const recipients = Array.from(html.matchAll(/href="mailto:([^"?]+)/g), match => match[1]);
      expect(new Set(recipients)).toEqual(new Set(['support@bookadink.com']));
    }
  });

  it('keeps the credit conditions and manual DUPR workflow visible', () => {
    const html = renderToStaticMarkup(<Features />);
    expect(html).toContain('Before the deadline');
    expect(html).toContain('Late cancellation');
    expect(html).toContain('another player pays for your spot');
    expect(html).toContain('forfeit the booking cost');
    expect(html).toContain('DUPR-compatible CSV for manual upload');
    expect(html).toContain('Book a Dink is an independent platform and is not affiliated with or endorsed by DUPR.');
  });
});
