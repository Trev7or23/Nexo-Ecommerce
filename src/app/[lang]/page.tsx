import { Suspense } from 'react'
import { useTranslations } from 'next-intl'
import { getProducts } from '@/modules/products/product.action'
import { ProductCard } from '@/components/products/product-card'
import { Skeleton } from '@/components/ui/skeleton'

export default function Home() {
  const t = useTranslations('HomePage')

  return (
    <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-6 p-6">
      <h1 className="text-2xl font-semibold">{t('title')}</h1>
      <Suspense fallback={<ProductsSkeleton />}>
        <Products />
      </Suspense>
    </main>
  )
}

async function Products() {
  const { items } = await getProducts({ page: 1 })

  if (items.length === 0) {
    return <EmptyProducts />
  }

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  )
}

function EmptyProducts() {
  const t = useTranslations('HomePage')

  return <p className="text-muted-foreground">{t('empty')}</p>
}

function ProductsSkeleton() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: 6 }).map((_, index) => (
        <Skeleton key={index} className="h-44 w-full rounded-xl" />
      ))}
    </div>
  )
}
