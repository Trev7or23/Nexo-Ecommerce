import { describe, expect, it } from 'vitest'
import { toProductDto } from './product.mapper'

const baseRow = {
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
}

describe('toProductDto', () => {
  it('maps a product row to a DTO', () => {
    expect(toProductDto(baseRow)).toEqual({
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
      createdAt: '2026-01-02T03:04:05.000Z',
      images: [],
    })
  })

  it('maps related images when provided', () => {
    const dto = toProductDto({
      ...baseRow,
      id: 2,
      images: [
        { id: 10, productId: 2, url: 'https://cdn.test/a.png' },
        { id: 11, productId: 2, url: 'https://cdn.test/b.png' },
      ],
    })

    expect(dto.images).toEqual([
      { id: 10, url: 'https://cdn.test/a.png' },
      { id: 11, url: 'https://cdn.test/b.png' },
    ])
  })

  it('keeps nullable fields as null', () => {
    const dto = toProductDto({
      ...baseRow,
      rating: null,
      eta: null,
      popular: null,
      discount: null,
    })

    expect(dto.rating).toBeNull()
    expect(dto.eta).toBeNull()
    expect(dto.popular).toBeNull()
    expect(dto.discount).toBeNull()
  })
})
