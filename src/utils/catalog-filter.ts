import type { ProductDto } from '@/modules/products/dtos'

export function filterProductsByCategory(
  products: ProductDto[],
  category: string | null
): ProductDto[] {
  if (category == null) return products

  return products.filter((product) => product.category === category)
}
