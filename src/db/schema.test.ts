import { getTableColumns, getTableName } from 'drizzle-orm'
import { describe, expect, it } from 'vitest'
import { productImages, products } from '@db/schema'

describe('database schema', () => {
  it('exposes the products table with its core columns', () => {
    expect(getTableName(products)).toBe('products')
    expect(Object.keys(getTableColumns(products))).toEqual(
      expect.arrayContaining(['id', 'slug', 'name', 'price', 'category'])
    )
  })

  it('exposes the product images table linked to products', () => {
    expect(getTableName(productImages)).toBe('product_images')
    expect(Object.keys(getTableColumns(productImages))).toEqual(
      expect.arrayContaining(['id', 'productId', 'url'])
    )
  })
})
