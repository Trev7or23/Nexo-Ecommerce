import { Suspense } from 'react'
import Container from '@/components/shared/ui/container'
import HomeContent from './_components/content'
import SearchBar from '@/components/search'
import CatalogSkeleton from './_components/catalog/skeleton'

export default function Home({ searchParams }: PageProps<'/[lang]'>) {
  return (
    <main className="flex-1 py-xl md:py-2xl">
      <Container className="flex flex-col gap-xl md:gap-2xl">
        <SearchBar />
        <Suspense fallback={<CatalogSkeleton />}>
          <HomeContent searchParams={searchParams} />
        </Suspense>
      </Container>
    </main>
  )
}
