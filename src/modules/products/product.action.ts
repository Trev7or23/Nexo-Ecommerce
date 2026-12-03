'use server'

import type { PaginatedProductsDto } from './product.dto'
import { toProductDto } from './product.mapper'
import { listImagesByProductIds, listProducts } from './product.repo'
import { getProductsInputSchema, type GetProductsInput } from './product.schema'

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
