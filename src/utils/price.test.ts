import { describe, expect, it } from 'vitest'
import { formatPrice, getDiscountedPrice } from '@utils/price'

describe('formatPrice', () => {
  it('formats a string price as USD in English', () => {
    const formatted = formatPrice('199.99', 'en')
    expect(formatted).toContain('199')
    expect(formatted).toContain('$')
  })

  it('formats a numeric price as USD in Spanish', () => {
    const formatted = formatPrice(199.99, 'es')
    expect(formatted).toContain('199')
    expect(formatted).toContain('US$')
  })
})

describe('getDiscountedPrice', () => {
  it('returns null when there is no discount', () => {
    expect(getDiscountedPrice('199.99', null)).toBeNull()
    expect(getDiscountedPrice('199.99', 0)).toBeNull()
  })

  it('applies a percentage discount with two decimals', () => {
    expect(getDiscountedPrice('199.99', 20)).toBe('159.99')
    expect(getDiscountedPrice('100.00', 10)).toBe('90.00')
  })
})
