import { Skeleton } from '@/components/ui/skeleton'
import { ProductGridSkeleton } from '@components/home/product-grid-skeleton'

export function HomeSkeleton() {
  return (
    <div className="flex flex-col gap-xl md:gap-2xl" aria-busy="true">
      <Skeleton className="mx-auto h-9 w-full rounded border border-outline bg-surface-container md:max-w-xl" />
      <div className="flex flex-wrap gap-sm md:justify-center">
        {Array.from({ length: 7 }, (_, index) => (
          <Skeleton key={index} className="h-7 w-20 rounded-full bg-surface-container" />
        ))}
      </div>
      <ProductGridSkeleton />
    </div>
  )
}
