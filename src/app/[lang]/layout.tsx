import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import '@app/globals.css'
import { routing } from '@/i18n/routing'
import SiteFooter from '@/components/shared/footer'
import SiteHeader from '@/components/shared/header'

import * as rootParams from 'next/root-params'
import AppProvider from '@/providers/app-provider'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Nexo Ecommerce',
  description: 'Minimalist dark e-commerce platform',
}

export const generateStaticParams = () => routing.locales.map((lang) => ({ lang }))

export default async function RootLayout({ children }: LayoutProps<'/[lang]'>) {
  const lang = await rootParams.lang()
  return (
    <html lang={lang} className={`h-full antialiased dark ${inter.variable}`}>
      <body className="flex min-h-full flex-col">
        <AppProvider>
          <SiteHeader />
          {children}
          <SiteFooter />
        </AppProvider>
      </body>
    </html>
  )
}
