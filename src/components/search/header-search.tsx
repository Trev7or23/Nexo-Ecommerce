'use client'

import { usePathname } from '@/i18n/navigation'
import SearchDialog from '@components/search/dialog'

export default function HeaderSearch() {
  const pathname = usePathname()

  if (!pathname.startsWith('/product/')) return null

  return <SearchDialog />
}
