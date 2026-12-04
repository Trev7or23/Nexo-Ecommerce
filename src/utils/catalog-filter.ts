import type { ProductDto } from '@/modules/products/dtos'

export interface CatalogFilter {
  query: string
  category: string | null
}

export function filterProducts(
  products: ProductDto[],
  { query, category }: CatalogFilter
): ProductDto[] {
  const normalizedQuery = query.trim().toLocaleLowerCase()

  return products.filter((product) => {
    if (category != null && product.category !== category) return false
    if (normalizedQuery === '') return true

    return (
      product.name.toLocaleLowerCase().includes(normalizedQuery) ||
      product.category.toLocaleLowerCase().includes(normalizedQuery)
    )
  })
}
