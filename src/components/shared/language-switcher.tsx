'use client'

import { useLocale, useTranslations } from 'next-intl'
import { cn } from 'cn'
import { usePathname, useRouter } from '@/i18n/navigation'
import { routing } from '@/i18n/routing'

import { Link } from '@i18n/navigation'
import { useTransition } from 'react'

interface LanguageSwitcherProps {
  label?: string
  className?: string
}

export function LanguageSwitcher({ label, className }: LanguageSwitcherProps) {
  const locale = useLocale()
  const pathname = usePathname()
  const router = useRouter()
  const t = useTranslations('LanguageSwitcher')

  const [isPending, startTransition] = useTransition()

  const handleChange = (value: string) => {
    startTransition(() => {
      router.replace(pathname, { locale: value })
    })
  }

  return (
    <div
      role="group"
      aria-label={label ?? t('label')}
      className={cn(
        'inline-flex items-center gap-xs rounded border border-outline bg-surface-container p-xs',
        className
      )}
    >
      {routing.locales.map((value) => {
        const active = locale === value

        return (
          <button
            key={value}
            type="button"
            aria-pressed={active}
            onClick={() => handleChange(value)}
            className={cn(
              'rounded-sm px-sm py-xs text-label-sm transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-focus-ring',
              active
                ? 'bg-primary text-on-primary'
                : 'text-on-surface-muted hover:bg-surface-hover hover:text-on-surface',
              isPending && 'opacity-60 pointer-events-none'
            )}
          >
            {value.toUpperCase()}
          </button>
        )
      })}
    </div>
  )
}
