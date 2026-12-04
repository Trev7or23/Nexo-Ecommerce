import { describe, expect, it } from 'vitest'
import type { ProductDto } from '@/modules/products/dtos'
import { filterProducts } from '@utils/catalog-filter'

function product(
  overrides: Partial<ProductDto> & Pick<ProductDto, 'id' | 'name' | 'category'>
): ProductDto {
  return {
    slug: `product-${overrides.id}`,
    description: '',
    inStock: 1,
    rating: null,
    eta: null,
    popular: false,
    price: '10.00',
    discount: null,
    createdAt: '2026-01-01T00:00:00.000Z',
    images: [],
    ...overrides,
  }
}

const products: ProductDto[] = [
  product({ id: 1, name: 'Redmi Note', category: 'Mobiles' }),
  product({ id: 2, name: 'Atomic Habits', category: 'Books' }),
  product({ id: 3, name: 'Galaxy S', category: 'Mobiles' }),
]

describe('filterProducts', () => {
  it('returns all products when query is empty and category is null', () => {
    expect(filterProducts(products, { query: '', category: null })).toHaveLength(3)
  })

  it('filters by category', () => {
    const result = filterProducts(products, { query: '', category: 'Mobiles' })
    expect(result.map((item) => item.id)).toEqual([1, 3])
  })

  it('matches name and category case-insensitively and trims the query', () => {
    expect(
      filterProducts(products, { query: '  habits ', category: null }).map((item) => item.id)
    ).toEqual([2])
    expect(
      filterProducts(products, { query: 'MOBILES', category: null }).map((item) => item.id)
    ).toEqual([1, 3])
  })

  it('combines query and category', () => {
    expect(
      filterProducts(products, { query: 'redmi', category: 'Mobiles' }).map((item) => item.id)
    ).toEqual([1])
    expect(filterProducts(products, { query: 'redmi', category: 'Books' })).toHaveLength(0)
  })
})
