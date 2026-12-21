import { NextRequest } from 'next/server'
import { expect, it, vi } from 'vitest'
import { middleware } from '../../middleware'

vi.mock('@supabase/ssr', () => ({
  createServerClient: () => { throw new Error('Session lookup attempted') },
}))

it.each(['app', 'www'])('serves /support without authentication on %s', async host => {
  const response = await middleware(new NextRequest(`https://${host}.bookadink.com/support`))
  expect(response.headers.get('x-middleware-next')).toBe('1')
})

it('keeps the session lookup for private routes', async () => {
  await expect(middleware(new NextRequest('https://www.bookadink.com/admin'))).rejects.toThrow('Session lookup attempted')
})
