import { useTranslations } from 'next-intl'
import { Link } from '@/i18n/navigation'
import Container from '@/components/shared/ui/container'
import LanguageSwitcher from '@components/shared/language-switcher'
import HeaderSearch from '@components/search/header-search'
import { Suspense } from 'react'

export default function Header() {
  const t = useTranslations('SiteHeader')

  return (
    <header className="sticky top-0 z-30 border-b border-outline bg-surface">
      <Container className="flex h-14 items-center justify-between md:h-16">
        <Link
          href="/"
          className="rounded-sm px-xs text-headline-md text-on-surface focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-focus-ring"
        >
          {t('brand')}
        </Link>
        <div className="flex items-center gap-sm">
          <HeaderSearch />
          <Suspense fallback={<div className="w-8 h-8" />}>
            <LanguageSwitcher label={t('languageLabel')} />
          </Suspense>
        </div>
      </Container>
    </header>
  )
}
