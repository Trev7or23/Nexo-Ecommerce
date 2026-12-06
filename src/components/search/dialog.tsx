'use client'

import { useState } from 'react'
import { useTranslations } from 'next-intl'
import { Search } from 'lucide-react'
import SearchBar from '@components/search'

export default function SearchDialog() {
  const t = useTranslations('Search')
  const [open, setOpen] = useState(false)

  return (
    <>
      <button
        type="button"
        aria-label={t('open')}
        aria-expanded={open}
        onClick={() => setOpen(true)}
        className="inline-flex size-9 items-center justify-center rounded-sm text-on-surface-muted transition-colors duration-state-change ease-state-change hover:text-on-surface focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-focus-ring"
      >
        <Search aria-hidden="true" className="size-[18px]" />
      </button>

      {open && (
        <div className="fixed inset-0 z-50 flex items-start justify-center px-md pt-24 md:pt-32">
          <div className="w-full md:max-w-xl">
            <SearchBar open={open} onOpenChange={setOpen} autoFocus />
          </div>
        </div>
      )}
    </>
  )
}
