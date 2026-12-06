import { Skeleton } from '@/components/ui/skeleton'
import ProductGridSkeleton from '@components/home/product/grid/skeleton'

export default function CatalogSkeleton() {
  return (
    <div className="flex flex-col gap-xl md:gap-2xl" aria-busy="true">
      <div className="flex flex-wrap gap-sm md:justify-center">
        {Array.from({ length: 7 }, (_, index) => (
          <Skeleton key={index} className="h-7 w-20 rounded-full bg-surface-container" />
        ))}
      </div>
      <ProductGridSkeleton />
    </div>
  )
}
