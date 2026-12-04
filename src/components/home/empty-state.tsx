import { useTranslations } from 'next-intl'

export function EmptyState() {
  const t = useTranslations('HomeCatalog')

  return <p className="text-body-md text-on-surface-muted">{t('empty')}</p>
}
