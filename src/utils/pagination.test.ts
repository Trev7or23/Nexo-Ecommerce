import { describe, expect, it } from 'vitest'
import type { ProductDto } from '@/modules/products/dtos'
import {
  buildCatalogQuery,
  hasNextPage,
  mergeProducts,
  parseCategoryParam,
  parsePageParam,
  resolvePage,
} from '@utils/pagination'

function product(overrides: Partial<ProductDto> & Pick<ProductDto, 'id'>): ProductDto {
  return {
    slug: `product-${overrides.id}`,
    name: `Product ${overrides.id}`,
    description: '',
    inStock: 1,
    rating: null,
    eta: null,
    popular: false,
    price: '10.00',
    discount: null,
    category: 'Mobiles',
    createdAt: '2026-01-01T00:00:00.000Z',
    images: [],
    ...overrides,
  }
}

describe('parsePageParam', () => {
  it('defaults to the first page when the param is missing or invalid', () => {
    expect(parsePageParam(undefined)).toBe(1)
    expect(parsePageParam('')).toBe(1)
    expect(parsePageParam('0')).toBe(1)
    expect(parsePageParam('-2')).toBe(1)
    expect(parsePageParam('2.5')).toBe(1)
    expect(parsePageParam('abc')).toBe(1)
  })

  it('accepts a positive integer and repeated params', () => {
    expect(parsePageParam('2')).toBe(2)
    expect(parsePageParam(['3', '4'])).toBe(3)
  })
})

describe('parseCategoryParam', () => {
  it('returns a trimmed category and handles repeated params', () => {
    expect(parseCategoryParam('  Books  ')).toBe('Books')
    expect(parseCategoryParam(['Mobiles', 'Books'])).toBe('Mobiles')
  })

  it('returns null when the category is missing or blank', () => {
    expect(parseCategoryParam(undefined)).toBeNull()
    expect(parseCategoryParam('')).toBeNull()
    expect(parseCategoryParam('   ')).toBeNull()
    expect(parseCategoryParam([])).toBeNull()
  })
})

describe('buildCatalogQuery', () => {
  it('keeps page one implicit and preserves the category', () => {
    expect(buildCatalogQuery(null, 1)).toBe('')
    expect(buildCatalogQuery('Books', 1)).toBe('category=Books')
    expect(buildCatalogQuery('Books', 2)).toBe('category=Books&page=2')
    expect(buildCatalogQuery(null, 3)).toBe('page=3')
  })
})

describe('resolvePage', () => {
  it('clamps the requested page to the available range', () => {
    expect(resolvePage('2', 3)).toBe(2)
    expect(resolvePage('99', 3)).toBe(3)
    expect(resolvePage('nope', 3)).toBe(1)
    expect(resolvePage('5', 0)).toBe(1)
  })
})

describe('mergeProducts', () => {
  it('appends only products that are not already loaded', () => {
    const merged = mergeProducts(
      [product({ id: 1 }), product({ id: 2 })],
      [product({ id: 2 }), product({ id: 3 })]
    )

    expect(merged.map((item) => item.id)).toEqual([1, 2, 3])
  })
})

describe('hasNextPage', () => {
  it('reports whether another page exists for the total', () => {
    expect(hasNextPage(1, 50, 20)).toBe(true)
    expect(hasNextPage(2, 50, 20)).toBe(true)
    expect(hasNextPage(3, 50, 20)).toBe(false)
    expect(hasNextPage(2, 40, 20)).toBe(false)
  })
})
