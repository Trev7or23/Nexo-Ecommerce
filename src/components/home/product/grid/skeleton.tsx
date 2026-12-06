import { Skeleton } from '@/components/ui/skeleton'

export default function ProductGridSkeleton({ count = 6 }: { count?: number }) {
  return (
    <div
      role="status"
      aria-label="Loading products"
      aria-busy="true"
      className="grid grid-cols-1 gap-md md:grid-cols-3 md:gap-lg"
    >
      {Array.from({ length: count }, (_, index) => (
        <div
          key={index}
          className="flex flex-col overflow-hidden rounded-md border border-outline bg-surface-container"
        >
          <Skeleton className="aspect-[4/3] w-full rounded-none border-b border-outline bg-surface-hover" />
          <div className="flex flex-col gap-sm p-md">
            <Skeleton className="h-4 w-3/4 bg-surface-hover" />
            <Skeleton className="h-4 w-1/3 bg-surface-hover" />
          </div>
        </div>
      ))}
    </div>
  )
}
