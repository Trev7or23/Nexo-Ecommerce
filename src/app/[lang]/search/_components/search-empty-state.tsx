import { useTranslations } from 'next-intl'
import { Search } from 'lucide-react'
import { Link } from '@/i18n/navigation'

export default function SearchEmptyState() {
  const t = useTranslations('Search')

  return (
    <section
      aria-label={t('noResults')}
      className="flex flex-col items-center justify-center gap-md rounded-md border border-outline bg-surface-container p-xl text-center md:p-2xl"
    >
      <Search aria-hidden="true" className="size-7 text-on-surface-muted md:size-8" />
      <div className="flex flex-col gap-xs">
        <h2 className="text-headline-md text-on-surface">{t('noResults')}</h2>
        <p className="text-body-sm text-on-surface-muted md:text-body-md">
          {t('emptyDescription')}
        </p>
      </div>
      <Link
        href="/"
        className="inline-flex w-full items-center justify-center rounded border border-primary bg-primary px-md py-sm text-label-md text-on-primary transition-colors duration-state-change ease-state-change hover:border-on-surface-muted hover:bg-on-surface-muted focus-visible:ring-1 focus-visible:ring-focus-ring focus-visible:ring-offset-2 focus-visible:ring-offset-surface focus-visible:outline-none md:w-auto"
      >
        {t('backToHome')}
      </Link>
    </section>
  )
}
