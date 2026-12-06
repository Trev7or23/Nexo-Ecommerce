import type { InferSelectModel } from 'drizzle-orm'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { productImages, products } from '@/db/schema'

vi.mock('@modules/products/repos', () => ({
  searchProducts: vi.fn(),
  listImagesByProductIds: vi.fn(),
}))

import {
  listImagesByProductIds,
  searchProducts as searchProductsRepo,
} from '@modules/products/repos'
import { searchProducts } from '.'

type ProductRow = InferSelectModel<typeof products>
type ProductImageRow = InferSelectModel<typeof productImages>

const searchProductsRepoMock = vi.mocked(searchProductsRepo)
const listImagesMock = vi.mocked(listImagesByProductIds)

function productRow(overrides: Partial<ProductRow> = {}): ProductRow {
  return {
    id: 1,
    slug: 'aurora-hoodie',
    name: 'Aurora Hoodie',
    description: 'Warm hoodie',
    inStock: 12,
    rating: 4.5,
    eta: 3,
    popular: true,
    price: '199.99',
    discount: 10,
    category: 'hoodies',
    createdAt: new Date('2026-01-02T03:04:05.000Z'),
    ...overrides,
  }
}

beforeEach(() => {
  vi.clearAllMocks()
})

describe('searchProducts', () => {
  it('searches by query with default limit and maps products', async () => {
    searchProductsRepoMock.mockResolvedValue([productRow({ id: 3, name: 'Aurora Hoodie' })])
    listImagesMock.mockResolvedValue(
      new Map<number, ProductImageRow[]>([
        [3, [{ id: 30, productId: 3, url: 'https://cdn.test/a.png' }]],
      ])
    )

    const result = await searchProducts({ q: '  aurora  ' })

    expect(searchProductsRepoMock).toHaveBeenCalledWith({ query: 'aurora', limit: 5 })
    expect(result).toHaveLength(1)
    expect(result[0]).toMatchObject({
      id: 3,
      name: 'Aurora Hoodie',
      images: [{ id: 30, url: 'https://cdn.test/a.png' }],
    })
  })

  it('forwards an explicit limit', async () => {
    searchProductsRepoMock.mockResolvedValue([])
    listImagesMock.mockResolvedValue(new Map<number, ProductImageRow[]>())

    await searchProducts({ q: 'hoodie', limit: 3 })

    expect(searchProductsRepoMock).toHaveBeenCalledWith({ query: 'hoodie', limit: 3 })
  })

  it('rejects an empty query without hitting the repository', async () => {
    await expect(searchProducts({ q: '   ' })).rejects.toThrow()
    expect(searchProductsRepoMock).not.toHaveBeenCalled()
  })
})
