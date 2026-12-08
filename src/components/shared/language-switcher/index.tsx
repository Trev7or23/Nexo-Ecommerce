'use client'

import { useLocale, useTranslations } from 'next-intl'
import { cn } from 'cn'
import { usePathname, useRouter } from '@/i18n/navigation'
import { routing } from '@/i18n/routing'
import { useTransition } from 'react'
import Button from './Button'
import { useSearchParams } from 'next/navigation'

interface Props {
  label?: string
  className?: string
}

export default function LanguageSwitcher({ label, className }: Props) {
  const locale = useLocale()
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const router = useRouter()
  const t = useTranslations('LanguageSwitcher')

  const [isPending, startTransition] = useTransition()

  const handleChange = (value: string) => {
    const query = searchParams.toString()
    const href = query ? `${pathname}?${query}` : pathname
    startTransition(() => {
      router.replace(href, { locale: value })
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
          <Button
            onChange={handleChange}
            active={active}
            value={value}
            key={value}
            isPending={isPending}
          />
        )
      })}
    </div>
  )
}
