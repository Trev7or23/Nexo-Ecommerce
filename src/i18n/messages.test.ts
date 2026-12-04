import { existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'
import { routing } from '@i18n/routing'

const messagesDir = fileURLToPath(new URL('../../messages', import.meta.url))

function messagesPath(locale: string) {
  return join(messagesDir, `${locale}.json`)
}

function loadMessages(locale: string): Record<string, unknown> {
  return JSON.parse(readFileSync(messagesPath(locale), 'utf8'))
}

function collectKeys(value: unknown, prefix = ''): string[] {
  if (value === null || typeof value !== 'object' || Array.isArray(value)) {
    return [prefix]
  }

  return Object.entries(value as Record<string, unknown>)
    .flatMap(([key, child]) => collectKeys(child, prefix ? `${prefix}.${key}` : key))
    .sort()
}

describe('i18n messages', () => {
  it('provides a parseable messages file for every configured locale', () => {
    for (const locale of routing.locales) {
      const file = messagesPath(locale)
      expect(existsSync(file), `missing messages/${locale}.json`).toBe(true)
      expect(() => loadMessages(locale)).not.toThrow()
    }
  })

  it('keeps the same message keys across all locales', () => {
    const [referenceLocale, ...otherLocales] = routing.locales
    const referenceKeys = collectKeys(loadMessages(referenceLocale))

    for (const locale of otherLocales) {
      expect(collectKeys(loadMessages(locale)), `key mismatch in ${locale}.json`).toEqual(
        referenceKeys
      )
    }
  })

  it('does not ship empty message files', () => {
    for (const locale of routing.locales) {
      expect(collectKeys(loadMessages(locale)).length).toBeGreaterThan(0)
    }
  })
})
