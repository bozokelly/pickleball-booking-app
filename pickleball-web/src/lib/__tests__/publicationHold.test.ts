import { readFileSync } from 'node:fs'
import { afterEach, expect, it, vi } from 'vitest'

afterEach(() => {
  vi.unstubAllEnvs()
  vi.resetModules()
})

it('disables automatic main deployments at both project roots', () => {
  for (const path of ['../vercel.json', 'vercel.json']) {
    expect(JSON.parse(readFileSync(path, 'utf8')).git.deploymentEnabled).toEqual({ main: false })
  }
})

it.each([
  ['production', 'main'],
  ['production', 'other'],
  ['preview', 'main'],
  ['', 'other'],
])('blocks hosted %s builds on %s', async (environment, branch) => {
  vi.stubEnv('VERCEL', '1')
  vi.stubEnv('VERCEL_ENV', environment)
  vi.stubEnv('VERCEL_GIT_COMMIT_REF', branch)
  await expect(import('../../../next.config')).rejects.toThrow('Public website release is on hold')
})

it('retains the protected preview and its indexing policy', async () => {
  vi.stubEnv('VERCEL', '1')
  vi.stubEnv('VERCEL_ENV', 'preview')
  vi.stubEnv('VERCEL_GIT_COMMIT_REF', 'fix/club-sharing-certification')
  const { default: config } = await import('../../../next.config')
  expect(await config.headers?.()).toContainEqual({
    source: '/:path*',
    headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow, noarchive' }],
  })
})
