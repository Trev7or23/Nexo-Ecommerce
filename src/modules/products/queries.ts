import { findAllSlugs, findProductBySlug, listImagesByProductIds } from './repos'
import { getProductBySlugInputSchema } from './schemas'
import { toProductDto } from './mappers'
import { ProductDto } from './dtos'
import { cacheLife, cacheTag } from 'next/cache'

export async function getAllProductSlugs() {
  return await findAllSlugs()
}

export async function getProductBySlug(slug: string): Promise<ProductDto | null> {
  'use cache'

  cacheLife('hours')
  cacheTag('products', `product:${slug}`)

  const { slug: normalizedSlug } = getProductBySlugInputSchema.parse({ slug })
  const row = await findProductBySlug(normalizedSlug)

  if (!row) return null

  const imagesByProductId = await listImagesByProductIds([row.id])

  return toProductDto({ ...row, images: imagesByProductId.get(row.id) ?? [] })
}
