import { Suspense } from 'react'
import { getTranslations } from 'next-intl/server'
import Container from '@/components/shared/ui/container'
import { Skeleton } from '@/components/ui/skeleton'
import SearchBar from '@/components/search'

async function SearchContent({ searchParams }: SearchPageProps) {
  const t = await getTranslations('SearchPage')
  const { q } = await searchParams
  const query = (Array.isArray(q) ? q[0] : q)?.trim() ?? ''

  return (
    <>
      <SearchBar key={query} initialQuery={query} />
      <p className="text-body-md text-on-surface-muted">
        {query ? t('results', { query }) : t('title')}
      </p>
    </>
  )
}

function SearchContentSkeleton() {
  return (
    <div className="flex flex-col gap-xl" aria-busy="true">
      <Skeleton className="h-11 w-full max-w-xl md:mx-auto bg-surface-container" />
      <Skeleton className="h-6 w-64 bg-surface-container" />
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
