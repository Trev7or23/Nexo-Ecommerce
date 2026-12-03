import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

const DATABASE_URL = 'postgresql://user:password@localhost:5432/app'
const LOCAL_DATABASE_URL = 'postgresql://user:password@localhost:5432/app_local'

async function importEnv() {
  return import('./env')
}

describe('env', () => {
  beforeEach(() => {
    vi.resetModules()
    vi.unstubAllEnvs()
    // Ensure the validation short-circuit is never active during tests.
    vi.stubEnv('SKIP_ENV_VALIDATION', undefined)
  })

  afterEach(() => {
    vi.unstubAllEnvs()
    vi.resetModules()
  })

  it('exposes valid server environment variables', async () => {
    vi.stubEnv('DATABASE_URL', DATABASE_URL)
    const { env } = await importEnv()
    expect(env.DATABASE_URL).toBe(DATABASE_URL)
  })

  it('rejects a malformed DATABASE_URL', async () => {
    vi.stubEnv('DATABASE_URL', 'not-a-url')
    await expect(importEnv()).rejects.toThrow()
  })
})
