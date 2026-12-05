'use client'

import { createNavigationStore } from '@/store/navigation-store'
import { createContext, useState, type ReactNode } from 'react'

type NavigationStoreApi = ReturnType<typeof createNavigationStore>
export const NavigationStoreContext = createContext<NavigationStoreApi | undefined>(undefined)

interface Props {
  children: ReactNode
}
export function NavigationStoreProvider({ children }: Props) {
  const [store] = useState(() => createNavigationStore())

  return <NavigationStoreContext.Provider value={store}>{children}</NavigationStoreContext.Provider>
}
