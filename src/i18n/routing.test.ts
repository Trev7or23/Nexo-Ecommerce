import { describe, expect, it } from 'vitest'
import { routing } from '@i18n/routing'

describe('routing', () => {
  it('ships at least one locale', () => {
    expect(routing.locales.length).toBeGreaterThan(0)
  })

  it('includes the default locale among the supported locales', () => {
    expect(routing.locales).toContain(routing.defaultLocale)
  })

  it('keeps locales unique', () => {
    expect(new Set(routing.locales).size).toBe(routing.locales.length)
  })
})
