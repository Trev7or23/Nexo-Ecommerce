'use client'

import { useState } from 'react'

interface UseComboboxKeyboardParams {
  listVisible: boolean
  optionCount: number
}

interface UseComboboxKeyboardResult {
  activeIndex: number
  setActiveIndex: React.Dispatch<React.SetStateAction<number>>
  resetActiveIndex: () => void
  handleKeyDown: (event: React.KeyboardEvent<HTMLInputElement>) => void
}

export function useComboboxKeyboard({
  listVisible,
  optionCount,
}: UseComboboxKeyboardParams): UseComboboxKeyboardResult {
  const [activeIndex, setActiveIndex] = useState(-1)

  function resetActiveIndex() {
    setActiveIndex(-1)
  }

  function handleKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
    if (!listVisible) return

    if (event.key === 'ArrowDown') {
      event.preventDefault()
      setActiveIndex((prev) => (optionCount === 0 ? -1 : (prev + 1) % optionCount))
      return
    }

    if (event.key === 'ArrowUp') {
      event.preventDefault()
      setActiveIndex((prev) => (optionCount === 0 ? -1 : prev <= 0 ? optionCount - 1 : prev - 1))
      return
    }

    if (event.key === 'Home' && optionCount > 0) {
      event.preventDefault()
      setActiveIndex(0)
      return
    }

    if (event.key === 'End' && optionCount > 0) {
      event.preventDefault()
      setActiveIndex(optionCount - 1)
    }
  }

  return { activeIndex, setActiveIndex, resetActiveIndex, handleKeyDown }
}
