'use server'

import type { PaginatedProductsDto, ProductDto } from '@modules/products/dtos'
import { toProductDto } from '@modules/products/mappers'
import {
  findProductBySlug,
  listImagesByProductIds,
  listProductCategories,
  listProducts,
} from '@modules/products/repos'
import {
  getProductBySlugInputSchema,
  getProductsInputSchema,
  type GetProductsInput,
} from '@modules/products/schemas'

export async function getProductCategories(): Promise<string[]> {
  return listProductCategories()
}

export async function getProductBySlug(slug: string): Promise<ProductDto | null> {
  const { slug: normalizedSlug } = getProductBySlugInputSchema.parse({ slug })
  const row = await findProductBySlug(normalizedSlug)

  if (!row) return null

  const imagesByProductId = await listImagesByProductIds([row.id])

  return toProductDto({ ...row, images: imagesByProductId.get(row.id) ?? [] })
}

export async function getProducts(input: GetProductsInput): Promise<PaginatedProductsDto> {
  const { page, pageSize, category } = getProductsInputSchema.parse(input)

  const { rows, total } = await listProducts({
    category,
    limit: pageSize,
    offset: (page - 1) * pageSize,
  })

  const imagesByProductId = await listImagesByProductIds(rows.map((row) => row.id))

  const items = rows.map((row) =>
    toProductDto({ ...row, images: imagesByProductId.get(row.id) ?? [] })
  )

  const totalPages = Math.ceil(total / pageSize)

  return {
    items,
    page,
    pageSize,
    total,
    totalPages,
    hasNextPage: page < totalPages,
    hasPreviousPage: page > 1,
  }
}
