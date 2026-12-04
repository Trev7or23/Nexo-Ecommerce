import type { ProductDto } from '@/modules/products/dtos'

export const PAGE_SIZE = 20

export function parsePageParam(value: string | string[] | undefined): number {
  const raw = Array.isArray(value) ? value[0] : value

  if (!raw || !/^\d+$/.test(raw)) return 1

  const page = Number(raw)
  return Number.isSafeInteger(page) && page > 0 ? page : 1
}

export function resolvePage(value: string | string[] | undefined, totalPages: number): number {
  const lastPage = Math.max(1, totalPages)
  return Math.min(parsePageParam(value), lastPage)
}

export function parseCategoryParam(value: string | string[] | undefined): string | null {
  const raw = Array.isArray(value) ? value[0] : value
  const category = raw?.trim()

  return category ? category : null
}

export function buildCatalogQuery(category: string | null, page: number): string {
  const params = new URLSearchParams()

  if (category) params.set('category', category)
  if (page > 1) params.set('page', String(page))

  return params.toString()
}

export function mergeProducts(current: ProductDto[], incoming: ProductDto[]): ProductDto[] {
  const seen = new Set(current.map((product) => product.id))
  const merged = [...current]

  for (const product of incoming) {
    if (seen.has(product.id)) continue
    seen.add(product.id)
    merged.push(product)
  }

  return merged
}

export function hasNextPage(page: number, total: number, pageSize = PAGE_SIZE): boolean {
  return page * pageSize < total
}
