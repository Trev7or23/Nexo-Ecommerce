import { describe, expect, it } from 'vitest'
import {
  getProductBySlugInputSchema,
  getProductsInputSchema,
  searchProductsInputSchema,
} from '@modules/products/schemas'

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

  it('accepts the maximum pageSize and rejects anything above it', () => {
    expect(getProductsInputSchema.parse({ pageSize: 50 }).pageSize).toBe(50)
    expect(() => getProductsInputSchema.parse({ pageSize: 51 })).toThrow()
  })
})

describe('getProductBySlugInputSchema', () => {
  it('trims the slug', () => {
    expect(getProductBySlugInputSchema.parse({ slug: '  aurora-hoodie  ' }).slug).toBe(
      'aurora-hoodie'
    )
  })

  it('rejects an empty slug', () => {
    expect(() => getProductBySlugInputSchema.parse({ slug: '   ' })).toThrow()
  })
})

describe('searchProductsInputSchema', () => {
  it('applies the default limit', () => {
    expect(searchProductsInputSchema.parse({ q: 'hoodie' }).limit).toBe(5)
  })

  it('trims the query', () => {
    expect(searchProductsInputSchema.parse({ q: '  hoodie  ' }).q).toBe('hoodie')
  })

  it('rejects an empty query', () => {
    expect(() => searchProductsInputSchema.parse({ q: '   ' })).toThrow()
  })

  it('accepts limit up to 10 and rejects above it', () => {
    expect(searchProductsInputSchema.parse({ q: 'hoodie', limit: 10 }).limit).toBe(10)
    expect(() => searchProductsInputSchema.parse({ q: 'hoodie', limit: 11 })).toThrow()
  })

  it('rejects limit below 1', () => {
    expect(() => searchProductsInputSchema.parse({ q: 'hoodie', limit: 0 })).toThrow()
  })
})
