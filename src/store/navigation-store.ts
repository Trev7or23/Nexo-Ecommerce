import { createStore } from 'zustand'

export type NavigationState = {
  isNavigating: boolean
  setNavigating: (v: boolean) => void
}

export const createNavigationStore = () => {
  return createStore<NavigationState>((set) => ({
    isNavigating: false,
    setNavigating: (v) => set({ isNavigating: v }),
  }))
}
