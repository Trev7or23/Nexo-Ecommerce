import { Suspense } from 'react'
import { getLocale, getTranslations } from 'next-intl/server'
import Container from '@/components/shared/ui/container'
import { Skeleton } from '@/components/ui/skeleton'
import SearchBar from '@/components/search'
import { searchProducts } from '@/modules/products/services'
import SearchEmptyState from './_components/search-empty-state'
import SearchResultsList from './_components/search-results-list'

async function SearchContent({ searchParams }: SearchPageProps) {
  const [t, locale] = await Promise.all([getTranslations('SearchPage'), getLocale()])
  const { q } = await searchParams
  const query = (Array.isArray(q) ? q[0] : q)?.trim() ?? ''

  if (!query) {
    return (
      <>
        <SearchBar />
        <p className="text-body-md text-on-surface-muted">{t('title')}</p>
      </>
    )
  }

  const products = await searchProducts({ q: query, limit: 10 })

  return (
    <>
      <SearchBar key={query} initialQuery={query} />
      <div className="flex items-baseline justify-between border-b border-outline pb-sm md:pb-md">
        <h1 className="text-headline-md text-on-surface md:text-headline-lg">
          {t('results', { query })}
        </h1>
        <span className="text-body-sm text-on-surface-muted tabular-nums">
          {t('count', { count: products.length })}
        </span>
      </div>

      {products.length > 0 ? (
        <SearchResultsList products={products} locale={locale} />
      ) : (
        <SearchEmptyState />
      )}
    </>
  )
}

function SearchContentSkeleton() {
  return (
    <div className="flex flex-col gap-xl" aria-busy="true">
      <Skeleton className="h-11 w-full max-w-xl bg-surface-container md:mx-auto" />
      <div className="flex items-baseline justify-between border-b border-outline pb-sm md:pb-md">
        <Skeleton className="h-7 w-48 bg-surface-container md:h-8" />
        <Skeleton className="h-5 w-20 bg-surface-container" />
      </div>
      <div className="flex flex-col gap-md">
        {Array.from({ length: 3 }, (_, index) => (
          <Skeleton
            key={index}
            className="h-20 w-full rounded-md bg-surface-container md:h-[88px]"
          />
        ))}
      </div>
    </div>
  )
}

interface SearchPageProps {
  searchParams: Promise<Record<string, string | string[] | undefined>>
}

export default function SearchPage({ searchParams }: SearchPageProps) {
  return (
    <main className="flex-1 py-xl md:py-2xl">
      <Container className="flex flex-col gap-xl md:gap-2xl">
        <Suspense fallback={<SearchContentSkeleton />}>
          <SearchContent searchParams={searchParams} />
        </Suspense>
      </Container>
    </main>
  )
}
