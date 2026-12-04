import { Suspense } from 'react'
import { Container } from '@/components/shared/container'
import { HomeContent } from '@/components/home/home-content'
import { HomeSkeleton } from '@/components/home/home-skeleton'

export default function Home({ searchParams }: PageProps<'/[lang]'>) {
  return (
    <main className="flex-1 py-xl md:py-2xl">
      <Container className="flex flex-col gap-xl md:gap-2xl">
        <Suspense fallback={<HomeSkeleton />}>
          <HomeContent searchParams={searchParams} />
        </Suspense>
      </Container>
    </main>
  )
}
