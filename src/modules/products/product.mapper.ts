import type { InferSelectModel } from 'drizzle-orm'
import { productImages, products } from '@/db/schema'
import type { ProductDto, ProductImageDto } from '@/modules/products/product.dto'

type ProductRow = InferSelectModel<typeof products>
type ProductImageRow = InferSelectModel<typeof productImages>

export type ProductWithImages = ProductRow & { images?: ProductImageRow[] }

export function toProductDto(row: ProductWithImages): ProductDto {
  return {
    id: row.id,
    slug: row.slug,
    name: row.name,
    description: row.description,
    inStock: row.inStock,
    rating: row.rating,
    eta: row.eta,
    popular: row.popular,
    price: row.price,
    discount: row.discount,
    category: row.category,
    createdAt: row.createdAt.toISOString(),
    images: (row.images ?? []).map(toProductImageDto),
  }
}

function toProductImageDto(row: ProductImageRow): ProductImageDto {
  return { id: row.id, url: row.url }
}
