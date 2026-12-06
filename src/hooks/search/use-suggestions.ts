'use client'

import { useEffect, useState } from 'react'
import type { ProductDto } from '@/modules/products/dtos'

const DEBOUNCE_MS = 300
const SUGGESTION_LIMIT = 5

interface UseSuggestionsResult {
  suggestions: ProductDto[]
  isFetching: boolean
  clearSuggestions: () => void
  markFetching: () => void
}

export function useSuggestions(query: string): UseSuggestionsResult {
  const [suggestions, setSuggestions] = useState<ProductDto[]>([])
  const [isFetching, setIsFetching] = useState(() => query.trim() !== '')

  useEffect(() => {
    const trimmed = query.trim()
    if (trimmed === '') return

    const controller = new AbortController()

    const timer = setTimeout(async () => {
      try {
        const response = await fetch(
          `/api/search?q=${encodeURIComponent(trimmed)}&limit=${SUGGESTION_LIMIT}`,
          { signal: controller.signal }
        )
        if (!response.ok) throw new Error(`Search failed: ${response.status}`)

        const data: { items: ProductDto[] } = await response.json()
        if (!controller.signal.aborted) setSuggestions(data.items)
      } catch (error) {
        if (controller.signal.aborted) return
        setSuggestions([])
        console.error(error)
      } finally {
        if (!controller.signal.aborted) setIsFetching(false)
      }
    }, DEBOUNCE_MS)

    return () => {
      clearTimeout(timer)
      controller.abort()
    }
  }, [query])

  function clearSuggestions() {
    setSuggestions([])
    setIsFetching(false)
  }

  function markFetching() {
    setIsFetching(true)
  }

  return { suggestions, isFetching, clearSuggestions, markFetching }
}
