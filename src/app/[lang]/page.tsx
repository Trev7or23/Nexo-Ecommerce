import { env } from '@/config/env'
import { useTranslations } from 'next-intl'

export default function Home() {
  const t = useTranslations('HomePage')
  return <main>{t('title')}</main>
}
