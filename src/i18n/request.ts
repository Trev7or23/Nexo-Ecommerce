import { hasLocale } from 'next-intl'
import { getRequestConfig } from 'next-intl/server'
import { notFound } from 'next/navigation'
import * as rootParams from 'next/root-params'
import { routing } from '@i18n/routing'

export default getRequestConfig(async ({ locale }) => {
  let lang = locale
  if (!lang) {
    const paramValue = await rootParams.lang()
    if (hasLocale(routing.locales, paramValue)) {
      lang = paramValue
    } else {
      notFound()
    }
  }

  return {
    locale: lang,
    messages: (await import(`../../messages/${lang}.json`)).default,
  }
})
