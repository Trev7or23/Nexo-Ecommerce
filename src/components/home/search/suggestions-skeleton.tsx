import { useTranslations } from 'next-intl'
import { Skeleton } from '@/components/ui/skeleton'

const SKELETON_ROWS = 5

export default function SuggestionsSkeleton() {
  const t = useTranslations('HomeSearch')

  return (
    <div role="status" aria-label={t('suggestions')} aria-busy="true" className="p-sm">
      <p className="px-sm py-xs text-label-sm text-on-surface-muted">{t('products')}</p>
      <ul className="flex flex-col">
        {Array.from({ length: SKELETON_ROWS }, (_, index) => (
          <li
            key={index}
            aria-hidden="true"
            className="flex items-center justify-between gap-sm rounded px-sm py-xs"
          >
            <span className="flex items-center gap-sm">
              <Skeleton className="size-8 shrink-0 rounded-sm bg-surface-hover" />
              <Skeleton className="h-4 w-32 bg-surface-hover" />
            </span>
            <Skeleton className="h-3.5 w-12 bg-surface-hover" />
            <Skeleton className="size-3.5 shrink-0 bg-surface-hover" />
          </li>
        ))}
      </ul>
    </div>
  )
}
