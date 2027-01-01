import { existsSync } from 'node:fs'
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
  await expect(middleware(new NextRequest('https://www.bookadink.com/dashboard'))).rejects.toThrow('Session lookup attempted')
})

it.each(['/admin', '/admin/clubs/test', '/dashboard/admin', '/dashboard/admin/create-game', '/dashboard/admin/club/test/messages',
  '/login?next=/admin', '/api/admin', '/api/admin/actions/note', '/api/admin/actions/reviewed',
  '/api/admin/bookings/test/resolve-hold', '/api/admin/bookings/test/retry-reconciliation',
  '/api/admin/account-deletion/test/process'])('blocks %s before auth or writes', async path => {
  for (const method of ['GET', 'POST']) {
    const response = await middleware(new NextRequest('https://www.bookadink.com' + path, { method }))
    expect(response.status).toBe(404)
    expect(response.headers.has('location')).toBe(false)
    expect(response.headers.get('cache-control')).toBe('no-store')
  }
})

it('keeps retired handlers out of the route tree', () => {
  for (const dir of ['admin', 'api/admin', 'dashboard/admin', '(auth)/login']) {
    expect(existsSync('src/app/' + dir)).toBe(false)
  }
})
