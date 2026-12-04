import { useTranslations } from 'next-intl'
import { Container } from '@components/shared/container'
import { LanguageSwitcher } from '@components/shared/language-switcher'

export function SiteFooter() {
  const t = useTranslations('SiteFooter')

  return (
    <footer className="mt-xl border-t border-outline md:mt-2xl">
      <Container className="flex items-center justify-between py-lg">
        <p className="text-body-sm text-on-surface-muted">{t('tagline')}</p>
        <LanguageSwitcher label={t('languageLabel')} />
      </Container>
    </footer>
  )
}
