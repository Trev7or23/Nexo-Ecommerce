import type { ProductDto } from '@modules/products/dtos'
import { toProductDto } from '@modules/products/mappers'
import {
  listImagesByProductIds,
  searchProducts as searchProductsRepo,
} from '@modules/products/repos'
import { searchProductsInputSchema, type SearchProductsInput } from '@modules/products/schemas'

export async function searchProducts(input: SearchProductsInput): Promise<ProductDto[]> {
  const { q, limit } = searchProductsInputSchema.parse(input)

  const rows = await searchProductsRepo({ query: q, limit })
  const imagesByProductId = await listImagesByProductIds(rows.map((row) => row.id))

  return rows.map((row) => toProductDto({ ...row, images: imagesByProductId.get(row.id) ?? [] }))
}
