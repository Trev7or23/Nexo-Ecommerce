import { Suspense } from 'react'
import { getTranslations } from 'next-intl/server'
import Container from '@/components/shared/ui/container'
import { Skeleton } from '@/components/ui/skeleton'

async function SearchResults({ searchParams }: SearchPageProps) {
  const t = await getTranslations('SearchPage')
  const { q } = await searchParams
  const query = (Array.isArray(q) ? q[0] : q)?.trim()

  return (
    <p className="text-body-md text-on-surface-muted">
      {query ? t('results', { query }) : t('title')}
    </p>
  )
}

function SearchResultsSkeleton() {
  return <Skeleton className="h-6 w-64 bg-surface-container" aria-busy="true" />
}

interface SearchPageProps {
  searchParams: Promise<Record<string, string | string[] | undefined>>
}

export default function SearchPage({ searchParams }: SearchPageProps) {
  return (
    <main className="flex-1 py-xl md:py-2xl">
      <Container className="flex flex-col gap-xl md:gap-2xl">
        <Suspense fallback={<SearchResultsSkeleton />}>
          <SearchResults searchParams={searchParams} />
        </Suspense>
      </Container>
    </main>
  )
}
