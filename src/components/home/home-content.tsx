import { getProductCategories, getProducts } from '@/modules/products/actions'
import { HomeCatalog } from '@components/home/home-catalog'
import { PAGE_SIZE, mergeProducts, parseCategoryParam, resolvePage } from '@utils/pagination'

interface HomeContentProps {
  searchParams: Promise<Record<string, string | string[] | undefined>>
}

export async function HomeContent({ searchParams }: HomeContentProps) {
  const { page: pageParam, category: categoryParam } = await searchParams
  const categories = await getProductCategories()
  const requestedCategory = parseCategoryParam(categoryParam)
  const category =
    requestedCategory && categories.includes(requestedCategory) ? requestedCategory : null

  const firstPage = await getProducts({
    page: 1,
    pageSize: PAGE_SIZE,
    category: category ?? undefined,
  })
  const totalPages = Math.max(1, firstPage.totalPages)
  const page = resolvePage(pageParam, totalPages)

  const remainingPages = await Promise.all(
    Array.from({ length: page - 1 }, (_, index) =>
      getProducts({
        page: index + 2,
        pageSize: PAGE_SIZE,
        category: category ?? undefined,
      })
    )
  )

  const products = remainingPages.reduce(
    (current, result) => mergeProducts(current, result.items),
    firstPage.items
  )

  return (
    <HomeCatalog
      key={`${category ?? 'all'}:${page}`}
      initialProducts={products}
      initialPage={page}
      initialHasNextPage={page < totalPages}
      initialCategory={category}
      categories={categories}
    />
  )
}
