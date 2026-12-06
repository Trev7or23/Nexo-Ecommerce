'use client'

import { useLocale, useTranslations } from 'next-intl'
import Image from 'next/image'
import { ArrowUpRight } from 'lucide-react'
import { cn } from 'cn'
import type { ProductDto } from '@/modules/products/dtos'
import { formatPrice } from '@utils/price'
import SuggestionsSkeleton from '@components/home/search/suggestions-skeleton'

interface SuggestionsListProps {
  listId: string
  suggestions: ProductDto[]
  activeIndex: number
  isFetching: boolean
  showEmpty: boolean
  onHover: (index: number) => void
  onSelect: (product: ProductDto) => void
}

function optionId(listId: string, index: number) {
  return `${listId}-option-${index}`
}

export { optionId }

export default function SuggestionsList({
  listId,
  suggestions,
  activeIndex,
  isFetching,
  showEmpty,
  onHover,
  onSelect,
}: SuggestionsListProps) {
  const t = useTranslations('HomeSearch')
  const locale = useLocale()

  return (
    <div
      id={listId}
      role="listbox"
      aria-label={t('suggestions')}
      className="absolute left-0 right-0 top-full z-10 mt-sm w-full overflow-hidden rounded-md border border-outline bg-surface-container"
    >
      {isFetching ? (
        <SuggestionsSkeleton />
      ) : showEmpty ? (
        <p className="p-md text-body-sm text-on-surface-muted">{t('noResults')}</p>
      ) : suggestions.length > 0 ? (
        <div className="p-sm">
          <p className="px-sm py-xs text-label-sm text-on-surface-muted">{t('products')}</p>
          <ul>
            {suggestions.map((product, index) => {
              const image = product.images[0]?.url
              const isActive = index === activeIndex

              return (
                <li
                  key={product.id}
                  id={optionId(listId, index)}
                  role="option"
                  aria-selected={isActive}
                  tabIndex={-1}
                  onMouseEnter={() => onHover(index)}
                  onPointerDown={(event) => {
                    event.preventDefault()
                    onSelect(product)
                  }}
                  className={cn(
                    'flex cursor-pointer items-center justify-between gap-sm rounded px-sm py-xs',
                    isActive && 'bg-surface-hover'
                  )}
                >
                  <span className="flex items-center gap-sm">
                    {image ? (
                      <Image
                        src={image}
                        alt=""
                        width={32}
                        height={32}
                        className={cn('size-8 rounded-sm border border-outline object-cover')}
                      />
                    ) : null}
                    <span className="text-body-sm text-on-surface">{product.name}</span>
                  </span>
                  <span className="text-label-sm text-on-surface tabular-nums">
                    {formatPrice(product.price, locale)}
                  </span>
                  <ArrowUpRight aria-hidden="true" className="size-3.5 text-on-surface-muted" />
                </li>
              )
            })}
          </ul>
        </div>
      ) : null}
    </div>
  )
}
