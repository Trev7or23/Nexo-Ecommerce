'use client'

import { useMemo, useRef, useState } from 'react'
import { useTranslations } from 'next-intl'
import { Loader2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import type { ProductDto } from '@/modules/products/dtos'
import { getProducts } from '@/modules/products/actions'
import { CategoryChips } from '@components/home/category-chips'
import { EmptyState } from '@components/home/empty-state'
import { HomeSearch } from '@components/home/home-search'
import { ProductGrid } from '@components/home/product-grid'
import { ProductGridSkeleton } from '@components/home/product-grid-skeleton'
import { filterProducts } from '@utils/catalog-filter'
import { PAGE_SIZE, buildCatalogQuery, mergeProducts } from '@utils/pagination'

interface HomeCatalogProps {
  initialProducts: ProductDto[]
  initialPage: number
  initialHasNextPage: boolean
  initialCategory: string | null
  categories: string[]
}

export function HomeCatalog({
  initialProducts,
  initialPage,
  initialHasNextPage,
  initialCategory,
  categories,
}: HomeCatalogProps) {
  const t = useTranslations('HomeCatalog')
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState<string | null>(initialCategory)
  const [products, setProducts] = useState(initialProducts)
  const [page, setPage] = useState(initialPage)
  const [hasNextPage, setHasNextPage] = useState(initialHasNextPage)
  const [isLoadingMore, setIsLoadingMore] = useState(false)
  const [isSwitchingCategory, setIsSwitchingCategory] = useState(false)
  const [error, setError] = useState(false)
  const requestIdRef = useRef(0)

  const filtered = useMemo(
    () => filterProducts(products, { query, category }),
    [products, query, category]
  )

  function writeCatalogUrl(nextCategory: string | null, nextPage: number) {
    const url = new URL(window.location.href)
    url.search = buildCatalogQuery(nextCategory, nextPage)
    window.history.replaceState(null, '', `${url.pathname}${url.search}${url.hash}`)
  }

  async function selectCategory(nextCategory: string | null) {
    if (nextCategory === category && !(error && products.length === 0)) return

    const requestId = ++requestIdRef.current
    setCategory(nextCategory)
    setProducts([])
    setPage(1)
    setHasNextPage(false)
    setIsLoadingMore(false)
    setIsSwitchingCategory(true)
    setError(false)
    writeCatalogUrl(nextCategory, 1)

    try {
      const result = await getProducts({
        page: 1,
        pageSize: PAGE_SIZE,
        category: nextCategory ?? undefined,
      })

      if (requestId !== requestIdRef.current) return

      setProducts(result.items)
      setHasNextPage(result.hasNextPage)
    } catch {
      if (requestId === requestIdRef.current) setError(true)
    } finally {
      if (requestId === requestIdRef.current) setIsSwitchingCategory(false)
    }
  }

  async function loadMore() {
    if (isLoadingMore || isSwitchingCategory || !hasNextPage) return

    const requestId = ++requestIdRef.current
    setIsLoadingMore(true)
    setError(false)

    try {
      const nextPage = page + 1
      const result = await getProducts({
        page: nextPage,
        pageSize: PAGE_SIZE,
        category: category ?? undefined,
      })

      if (requestId !== requestIdRef.current) return

      setProducts((current) => mergeProducts(current, result.items))
      setPage(nextPage)
      setHasNextPage(result.hasNextPage)
      writeCatalogUrl(category, nextPage)
    } catch {
      if (requestId === requestIdRef.current) setError(true)
    } finally {
      if (requestId === requestIdRef.current) setIsLoadingMore(false)
    }
  }

  return (
    <>
      <HomeSearch
        products={products}
        categories={categories}
        query={query}
        onQueryChange={setQuery}
        onSelectCategory={selectCategory}
      />
      <CategoryChips categories={categories} value={category} onChange={selectCategory} />
      <section
        aria-label={t('label')}
        aria-busy={isSwitchingCategory}
        className="flex flex-col gap-md md:gap-xl"
      >
        {isSwitchingCategory ? (
          <ProductGridSkeleton />
        ) : filtered.length > 0 ? (
          <ProductGrid products={filtered} />
        ) : error ? null : (
          <EmptyState />
        )}
        {error && (
          <p role="alert" className="text-center text-body-md text-on-surface-muted">
            {t('loadError')}
          </p>
        )}
        {hasNextPage && !isSwitchingCategory && (
          <div className="flex justify-center">
            <Button
              type="button"
              variant="outline"
              size="lg"
              onClick={loadMore}
              disabled={isLoadingMore}
              aria-busy={isLoadingMore}
              className="w-full md:w-auto"
            >
              {isLoadingMore && <Loader2 aria-hidden="true" className="animate-spin" />}
              {isLoadingMore ? t('loadingMore') : t('loadMore')}
            </Button>
          </div>
        )}
      </section>
    </>
  )
}
