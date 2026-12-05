import { NavigationStoreContext } from '@/providers/navigation-store-provider'
import { NavigationState } from '@/store/navigation-store'
import { useContext } from 'react'
import { useStore } from 'zustand'

export function useNavigationStore<T>(selector: (state: NavigationState) => T): T {
  const store = useContext(NavigationStoreContext)
  if (!store) throw new Error('Missing NavigationStoreProvider')
  return useStore(store, selector)
}
