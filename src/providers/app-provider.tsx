import { NextIntlClientProvider } from 'next-intl'
import type { ReactNode } from 'react'
import { NavigationStoreProvider } from './navigation-store-provider'

interface Props {
  children: ReactNode
}
export default function AppProvider({ children }: Props) {
  return (
    <NextIntlClientProvider>
      <NavigationStoreProvider>{children}</NavigationStoreProvider>
    </NextIntlClientProvider>
  )
}
