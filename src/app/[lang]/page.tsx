import { Suspense } from 'react'
import Container from '@/components/shared/ui/container'
import HomeContent from '@/components/home/content'
import HomeSearch from '@/components/home/search'
import CatalogSkeleton from '@/components/home/catalog/skeleton'

export default function Home({ searchParams }: PageProps<'/[lang]'>) {
  return (
    <main className="flex-1 py-xl md:py-2xl">
      <Container className="flex flex-col gap-xl md:gap-2xl">
        <HomeSearch />
        <Suspense fallback={<CatalogSkeleton />}>
          <HomeContent searchParams={searchParams} />
        </Suspense>
      </Container>
    </main>
  )
}
