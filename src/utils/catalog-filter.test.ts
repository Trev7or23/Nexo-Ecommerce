import { describe, expect, it } from 'vitest'
import type { ProductDto } from '@/modules/products/dtos'
import { filterProductsByCategory } from '@utils/catalog-filter'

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

describe('filterProductsByCategory', () => {
  it('returns all products when category is null', () => {
    expect(filterProductsByCategory(products, null)).toHaveLength(3)
  })

  it('filters by category', () => {
    const result = filterProductsByCategory(products, 'Mobiles')
    expect(result.map((item) => item.id)).toEqual([1, 3])
  })

  it('returns empty when category matches nothing', () => {
    expect(filterProductsByCategory(products, 'Books')).toHaveLength(1)
    expect(filterProductsByCategory(products, 'Gadgets')).toHaveLength(0)
  })
})
