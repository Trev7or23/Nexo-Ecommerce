'use client'

import { useEffect, useId, useRef, useState } from 'react'
import { useLocale, useTranslations } from 'next-intl'
import Image from 'next/image'
import { ArrowUpRight, Search, X } from 'lucide-react'
import { cn } from 'cn'
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from '@/components/ui/input-group'
import type { ProductDto } from '@/modules/products/dtos'
import { formatPrice } from '@utils/price'

interface HomeSearchProps {
  products: ProductDto[]
  categories: string[]
  query: string
  onQueryChange: (query: string) => void
  onSelectCategory: (category: string) => void
}

export function HomeSearch({
  products,
  categories,
  query,
  onQueryChange,
  onSelectCategory,
}: HomeSearchProps) {
  const t = useTranslations('HomeSearch')
  const locale = useLocale()
  const listId = useId()
  const [open, setOpen] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handlePointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false)
    }

    document.addEventListener('pointerdown', handlePointerDown)
    return () => document.removeEventListener('pointerdown', handlePointerDown)
  }, [])

  const normalized = query.trim().toLocaleLowerCase()
  const matchedCategories = categories
    .filter((category) => normalized === '' || category.toLocaleLowerCase().includes(normalized))
    .slice(0, 5)
  const matchedProducts = products
    .filter((product) => normalized === '' || product.name.toLocaleLowerCase().includes(normalized))
    .slice(0, 5)

  const close = () => setOpen(false)

  return (
    <section aria-label={t('label')} className="relative z-20 w-full md:mx-auto md:max-w-xl">
      <div ref={rootRef} className="relative w-full">
        <InputGroup className="h-12 w-full rounded-[6px] border-outline-hover bg-surface-container ring-1 ring-focus-ring md:h-11">
          <InputGroupAddon align="inline-start" className="pl-md">
            <Search aria-hidden="true" className="size-[18px] text-on-surface-muted" />
          </InputGroupAddon>
          <InputGroupInput
            type="text"
            autoComplete="off"
            aria-label={t('label')}
            placeholder={t('placeholder')}
            value={query}
            role="combobox"
            aria-expanded={open}
            aria-autocomplete="list"
            aria-controls={listId}
            onChange={(event) => {
              onQueryChange(event.target.value)
              setOpen(true)
            }}
            onFocus={() => setOpen(true)}
            className="h-full min-w-0 px-sm text-body-md text-on-surface placeholder:text-on-surface-muted"
          />
          {query !== '' && (
            <InputGroupButton
              aria-label={t('clear')}
              onClick={() => {
                onQueryChange('')
                close()
              }}
              className="px-md text-on-surface-muted hover:text-on-surface"
            >
              <X aria-hidden="true" className="size-[18px]" />
            </InputGroupButton>
          )}
        </InputGroup>

        {open && (
          <div
            id={listId}
            role="listbox"
            aria-label={t('suggestions')}
            className="mt-sm w-full overflow-hidden rounded-md border border-outline bg-surface-container"
          >
            {matchedCategories.length > 0 && (
              <div className="border-b border-outline p-sm">
                <p className="px-sm py-xs text-label-sm text-on-surface-muted">{t('categories')}</p>
                <ul>
                  {matchedCategories.map((category) => (
                    <li
                      key={category}
                      role="option"
                      aria-selected={false}
                      tabIndex={0}
                      onClick={() => {
                        onQueryChange('')
                        onSelectCategory(category)
                        close()
                      }}
                      onKeyDown={(event) => {
                        if (event.key === 'Enter' || event.key === ' ') {
                          event.preventDefault()
                          onQueryChange('')
                          onSelectCategory(category)
                          close()
                        }
                      }}
                      className="flex cursor-pointer items-center justify-between rounded px-sm py-xs text-body-sm text-on-surface hover:bg-surface-hover"
                    >
                      <span>{category}</span>
                      <ArrowUpRight aria-hidden="true" className="size-3.5 text-on-surface-muted" />
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {matchedProducts.length > 0 && (
              <div className="p-sm">
                <p className="px-sm py-xs text-label-sm text-on-surface-muted">{t('products')}</p>
                <ul>
                  {matchedProducts.map((product) => {
                    const image = product.images[0]?.url

                    return (
                      <li
                        key={product.id}
                        role="option"
                        aria-selected={false}
                        tabIndex={0}
                        onClick={() => {
                          onQueryChange(product.name)
                          close()
                        }}
                        onKeyDown={(event) => {
                          if (event.key === 'Enter' || event.key === ' ') {
                            event.preventDefault()
                            onQueryChange(product.name)
                            close()
                          }
                        }}
                        className="flex cursor-pointer items-center justify-between gap-sm rounded px-sm py-xs hover:bg-surface-hover"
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
                      </li>
                    )
                  })}
                </ul>
              </div>
            )}

            {matchedCategories.length === 0 && matchedProducts.length === 0 && (
              <p className="p-md text-body-sm text-on-surface-muted">{t('noResults')}</p>
            )}
          </div>
        )}
      </div>
    </section>
  )
}
