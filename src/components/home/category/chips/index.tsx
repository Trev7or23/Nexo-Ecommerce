'use client'

import { useTranslations } from 'next-intl'
import { cn } from 'cn'

interface CategoryChipsProps {
  categories: string[]
  value: string | null
  onChange: (category: string | null) => void
}

export default function CategoryChips({ categories, value, onChange }: CategoryChipsProps) {
  const t = useTranslations('HomeCategories')
  const options = [
    { value: null, label: t('all') },
    ...categories.map((category) => ({ value: category, label: category })),
  ]

  return (
    <section
      aria-label={t('label')}
      className="flex flex-wrap items-center gap-sm md:justify-center"
    >
      {options.map((option) => {
        const active = value === option.value

        return (
          <button
            key={option.value ?? 'all'}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(option.value)}
            className={cn(
              'inline-flex items-center justify-center rounded-full px-md py-xs text-label-md transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-focus-ring focus-visible:ring-offset-2 focus-visible:ring-offset-surface',
              active
                ? 'border border-primary bg-primary text-on-primary'
                : 'border border-outline bg-surface text-on-surface-muted hover:border-outline-hover hover:bg-surface-hover hover:text-on-surface active:bg-surface-active'
            )}
          >
            {option.label}
          </button>
        )
      })}
    </section>
  )
}
