import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import '@app/globals.css'
import { NextIntlClientProvider } from 'next-intl'
import { routing } from '@/i18n/routing'
import { SiteFooter } from '@/components/shared/site-footer'
import { SiteHeader } from '@/components/shared/site-header'

import * as rootParams from 'next/root-params'
import { NavigationStoreProvider } from '@/providers/navigation-store-provider'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'tu-ecommerce',
  description: 'Minimalist dark e-commerce platform',
}

export const generateStaticParams = () => routing.locales.map((lang) => ({ lang }))

export default async function RootLayout({ children }: LayoutProps<'/[lang]'>) {
  const lang = await rootParams.lang()
  return (
    <html lang={lang} className={`h-full antialiased dark ${inter.variable}`}>
      <body className="flex min-h-full flex-col">
        <NextIntlClientProvider>
          <SiteHeader />
          <NavigationStoreProvider>{children}</NavigationStoreProvider>

          <SiteFooter />
        </NextIntlClientProvider>
      </body>
    </html>
  )
}
