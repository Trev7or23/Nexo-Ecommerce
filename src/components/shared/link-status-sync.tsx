'use client'

import { useNavigationStore } from '@/hooks/use-navigation-store'
import { useLinkStatus } from 'next/link'
import { useEffect } from 'react'

export default function LinkStatusSync() {
  const { pending } = useLinkStatus()
  const setNavigating = useNavigationStore((s) => s.setNavigating)

  useEffect(() => {
    setNavigating(pending)
  }, [pending, setNavigating])

  return null
}
