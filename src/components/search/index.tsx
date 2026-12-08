'use client'

import { Suspense, useCallback, useEffect, useId, useRef, useState } from 'react'
import { useTranslations } from 'next-intl'
import { ArrowRight, Loader2, Search, X } from 'lucide-react'
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from '@/components/ui/input-group'
import type { ProductDto } from '@/modules/products/dtos'
import { useComboboxKeyboard } from '@/hooks/search/use-combobox-keyboard'
import { useSuggestions } from '@/hooks/search/use-suggestions'
import { useRouter } from '@/i18n/navigation'
import SearchOverlay from '@components/search/search-overlay'
import SuggestionsList, { optionId } from '@components/search/suggestions-list'
import { cn } from 'cn'
import { useSearchParams } from 'next/navigation'

interface SearchBarProps {
  initialQuery?: string
  open?: boolean
  onOpenChange?: (open: boolean) => void
  autoFocus?: boolean
}

export default function SearchBarWithSuspense({
  initialQuery = '',
  open,
  onOpenChange,
  autoFocus = false,
}: SearchBarProps) {
  return (
    <Suspense fallback={<div style={{ height: '40px', width: '100%' }} />}>
      <SearchBar
        initialQuery={initialQuery}
        open={open}
        onOpenChange={onOpenChange}
        autoFocus={autoFocus}
      />
    </Suspense>
  )
}

function SearchBar({
  initialQuery = '',
  open: controlledOpen,
  onOpenChange,
  autoFocus = false,
}: SearchBarProps) {
  const t = useTranslations('Search')
  const router = useRouter()
  const listId = useId()
  const [query, setQuery] = useState(initialQuery)
  const [internalOpen, setInternalOpen] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const rootRef = useRef<HTMLFormElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  const searchParams = useSearchParams()

  const isControlled = controlledOpen !== undefined
  const open = isControlled ? controlledOpen : internalOpen

  const hasQuery = query.trim() !== ''
  const listVisible = open && hasQuery
  const overlayVisible = isControlled ? open : listVisible

  const { suggestions, isFetching, clearSuggestions, markFetching } = useSuggestions(query)
  const { activeIndex, setActiveIndex, resetActiveIndex, handleKeyDown } = useComboboxKeyboard({
    listVisible,
    optionCount: suggestions.length,
  })

  console.log(isSubmitting)

  const setOpen = useCallback(
    (next: boolean) => {
      if (!isControlled) setInternalOpen(next)
      onOpenChange?.(next)
    },
    [isControlled, onOpenChange]
  )

  useEffect(() => {
    if (!autoFocus) return
    inputRef.current?.focus()
  }, [autoFocus])

  useEffect(() => {
    const handlePointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false)
    }

    document.addEventListener('pointerdown', handlePointerDown)
    return () => document.removeEventListener('pointerdown', handlePointerDown)
  }, [setOpen])

  useEffect(() => {
    if (!open) return

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }

    document.addEventListener('keydown', handleEscape)
    return () => document.removeEventListener('keydown', handleEscape)
  }, [open, setOpen])

  const close = () => {
    setOpen(false)
    resetActiveIndex()
  }

  useEffect(() => {
    setQuery(searchParams.get('q') ?? '')
  }, [searchParams])

  function selectSuggestion(product: ProductDto) {
    setQuery(product.name)
    clearSuggestions()
    close()
    inputRef.current?.focus()
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (activeIndex >= 0 && suggestions[activeIndex]) {
      selectSuggestion(suggestions[activeIndex])
      return
    }

    const trimmed = query.trim()
    if (trimmed === '' || trimmed === searchParams.get('q')) return

    setIsSubmitting(true)
    close()
    try {
      router.push({ pathname: '/search', query: { q: trimmed } })
    } finally {
      setIsSubmitting(false)
    }
  }

  function handleInputChange(event: React.ChangeEvent<HTMLInputElement>) {
    const next = event.target.value
    const trimmed = next.trim()

    setQuery(next)
    resetActiveIndex()
    setOpen(trimmed !== '')

    if (trimmed === '') clearSuggestions()
    else markFetching()
  }

  function handleInputFocus() {
    if (hasQuery || isControlled) setOpen(true)
  }

  function handleInputBlur(event: React.FocusEvent<HTMLInputElement>) {
    const next = event.relatedTarget
    if (next && rootRef.current?.contains(next)) return
    close()
  }

  function clearQuery() {
    setQuery('')
    clearSuggestions()
    if (!isControlled) close()
    else setOpen(false)
    inputRef.current?.focus()
  }

  const showEmpty = hasQuery && !isFetching && suggestions.length === 0
  const isPending = isFetching || isSubmitting

  return (
    <>
      {overlayVisible && <SearchOverlay onClose={close} />}
      <section
        aria-label={t('label')}
        className={cn(
          'relative w-full md:max-w-xl md:mx-auto',
          isControlled && 'z-50',
          open && 'z-50'
        )}
      >
        <form role="search" onSubmit={handleSubmit} ref={rootRef} className="relative w-full">
          <InputGroup className="h-12 w-full rounded-[6px] border-outline-hover bg-surface-container ring-1 ring-focus-ring md:h-11">
            <InputGroupAddon align="inline-start" className="pl-md">
              <Search aria-hidden="true" className="size-[18px] text-on-surface-muted" />
            </InputGroupAddon>
            <InputGroupInput
              ref={inputRef}
              type="search"
              name="q"
              autoComplete="off"
              aria-label={t('label')}
              placeholder={t('placeholder')}
              value={query}
              role="combobox"
              aria-expanded={listVisible}
              aria-autocomplete="list"
              aria-controls={listVisible ? listId : undefined}
              aria-activedescendant={
                listVisible && activeIndex >= 0 && suggestions[activeIndex]
                  ? optionId(listId, activeIndex)
                  : undefined
              }
              aria-busy={isFetching}
              onChange={handleInputChange}
              onFocus={handleInputFocus}
              onKeyDown={handleKeyDown}
              onBlur={handleInputBlur}
              className="h-full min-w-0 px-sm text-body-md text-on-surface placeholder:text-on-surface-muted"
            />
            {query !== '' && (
              <InputGroupButton
                aria-label={t('clear')}
                onPointerDown={(event) => event.preventDefault()}
                onClick={clearQuery}
                className="px-md text-on-surface-muted hover:text-on-surface"
              >
                <X aria-hidden="true" className="size-[18px]" />
              </InputGroupButton>
            )}
            <InputGroupButton
              type="submit"
              aria-label={t('submit')}
              aria-busy={isPending}
              disabled={isSubmitting}
              onPointerDown={(event) => event.preventDefault()}
              className="px-md text-on-surface-muted hover:text-on-surface"
            >
              {isPending ? (
                <Loader2 aria-hidden="true" className="size-[18px] animate-spin" />
              ) : (
                <ArrowRight aria-hidden="true" className="size-[18px]" />
              )}
            </InputGroupButton>
          </InputGroup>

          {listVisible && (
            <SuggestionsList
              listId={listId}
              suggestions={suggestions}
              activeIndex={activeIndex}
              isFetching={isFetching}
              showEmpty={showEmpty}
              onHover={setActiveIndex}
              onSelect={selectSuggestion}
            />
          )}
        </form>
      </section>
    </>
  )
}
