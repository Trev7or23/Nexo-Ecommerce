import type { InferSelectModel } from 'drizzle-orm'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { productImages, products } from '@/db/schema'

vi.mock('@modules/products/repos', () => ({
  findProductBySlug: vi.fn(),
  listProducts: vi.fn(),
  listProductCategories: vi.fn(),
  listImagesByProductIds: vi.fn(),
}))

import {
  findProductBySlug,
  listImagesByProductIds,
  listProductCategories,
  listProducts,
} from '@modules/products/repos'
import { getProductBySlug, getProductCategories, getProducts } from '.'

type ProductRow = InferSelectModel<typeof products>
type ProductImageRow = InferSelectModel<typeof productImages>

const listProductsMock = vi.mocked(listProducts)
const listCategoriesMock = vi.mocked(listProductCategories)
const listImagesMock = vi.mocked(listImagesByProductIds)
const findProductBySlugMock = vi.mocked(findProductBySlug)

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

describe('getProductCategories', () => {
  it('returns the categories from the repository', async () => {
    listCategoriesMock.mockResolvedValue(['Books', 'Mobiles'])

    await expect(getProductCategories()).resolves.toEqual(['Books', 'Mobiles'])
  })
})

describe('getProductBySlug', () => {
  it('returns the mapped product with its images', async () => {
    findProductBySlugMock.mockResolvedValue(productRow({ id: 7, slug: 'aurora-hoodie' }))
    listImagesMock.mockResolvedValue(
      new Map<number, ProductImageRow[]>([
        [7, [{ id: 70, productId: 7, url: 'https://cdn.test/a.png' }]],
      ])
    )

    const result = await getProductBySlug('  aurora-hoodie  ')

    expect(findProductBySlugMock).toHaveBeenCalledWith('aurora-hoodie')
    expect(result).toMatchObject({
      id: 7,
      slug: 'aurora-hoodie',
      images: [{ id: 70, url: 'https://cdn.test/a.png' }],
    })
  })

  it('returns null when the product does not exist', async () => {
    findProductBySlugMock.mockResolvedValue(null)

    await expect(getProductBySlug('missing-product')).resolves.toBeNull()
    expect(listImagesMock).not.toHaveBeenCalled()
  })

  it('rejects an empty slug without hitting the repository', async () => {
    await expect(getProductBySlug('   ')).rejects.toThrow()
    expect(findProductBySlugMock).not.toHaveBeenCalled()
  })
})

describe('getProducts', () => {
  it('applies pagination and returns a mapped page', async () => {
    listProductsMock.mockResolvedValue({ rows: [productRow()], total: 21 })
    listImagesMock.mockResolvedValue(new Map<number, ProductImageRow[]>())

    const result = await getProducts({ page: 2, pageSize: 10 })

    expect(listProductsMock).toHaveBeenCalledWith(
      expect.objectContaining({ category: undefined, limit: 10, offset: 10 })
    )
    expect(result).toMatchObject({
      page: 2,
      pageSize: 10,
      total: 21,
      totalPages: 3,
      hasNextPage: true,
      hasPreviousPage: true,
    })
    expect(result.items).toHaveLength(1)
    expect(result.items[0]).toMatchObject({
      id: 1,
      price: '199.99',
      createdAt: '2026-01-02T03:04:05.000Z',
      images: [],
    })
  })

  it('forwards the category filter', async () => {
    listProductsMock.mockResolvedValue({ rows: [], total: 0 })
    listImagesMock.mockResolvedValue(new Map<number, ProductImageRow[]>())

    await getProducts({ category: 'hoodies', page: 1, pageSize: 20 })

    expect(listProductsMock).toHaveBeenCalledWith(
      expect.objectContaining({ category: 'hoodies', limit: 20, offset: 0 })
    )
  })

  it('attaches images to their products', async () => {
    listProductsMock.mockResolvedValue({ rows: [productRow({ id: 7 })], total: 1 })
    listImagesMock.mockResolvedValue(
      new Map<number, ProductImageRow[]>([
        [7, [{ id: 70, productId: 7, url: 'https://cdn.test/a.png' }]],
      ])
    )

    const result = await getProducts({ page: 1, pageSize: 20 })

    expect(listImagesMock).toHaveBeenCalledWith([7])
    expect(result.items[0].images).toEqual([{ id: 70, url: 'https://cdn.test/a.png' }])
  })

  it('uses defaults when page and pageSize are omitted', async () => {
    listProductsMock.mockResolvedValue({ rows: [], total: 0 })
    listImagesMock.mockResolvedValue(new Map<number, ProductImageRow[]>())

    await getProducts({})

    expect(listProductsMock).toHaveBeenCalledWith(expect.objectContaining({ limit: 12, offset: 0 }))
  })

  it('rejects invalid input without hitting the repository', async () => {
    await expect(getProducts({ page: 0, pageSize: 10 })).rejects.toThrow()
    expect(listProductsMock).not.toHaveBeenCalled()
  })
})
