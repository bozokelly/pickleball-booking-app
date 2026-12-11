import { afterEach, expect, test, vi } from 'vitest';
import { GET } from './route';

afterEach(() => vi.unstubAllGlobals());

test('retired news returns no content, prevents caching and never fetches RSS', async () => {
  const fetcher = vi.fn();
  vi.stubGlobal('fetch', fetcher);
  const response = await GET();
  expect(response.status).toBe(410);
  expect(response.headers.get('Cache-Control')).toBe('no-store');
  expect(await response.json()).toEqual([]);
  expect(fetcher).not.toHaveBeenCalled();
});
