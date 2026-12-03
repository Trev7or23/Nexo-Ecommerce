import { describe, expect, it } from 'vitest'
import { getProductsInputSchema } from './product.schema'

describe('getProductsInputSchema', () => {
  it('applies defaults for page and pageSize', () => {
    const parsed = getProductsInputSchema.parse({})

    expect(parsed.page).toBe(1)
    expect(parsed.pageSize).toBe(12)
  })

  it('trims the category', () => {
    const parsed = getProductsInputSchema.parse({ category: '  hoodies  ', page: 1, pageSize: 10 })

    expect(parsed.category).toBe('hoodies')
  })

  it('rejects an empty category', () => {
    expect(() => getProductsInputSchema.parse({ category: '   ' })).toThrow()
  })

  it('rejects page below 1', () => {
    expect(() => getProductsInputSchema.parse({ page: 0 })).toThrow()
  })

  it('rejects a non-integer page', () => {
    expect(() => getProductsInputSchema.parse({ page: 1.5 })).toThrow()
  })

  it('rejects pageSize above the limit', () => {
    expect(() => getProductsInputSchema.parse({ pageSize: 21 })).toThrow()
  })
})
