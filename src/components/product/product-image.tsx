'use client'

import { useCallback, useState } from 'react'
import Image from 'next/image'
import { useTranslations } from 'next-intl'
import { ImageOff } from 'lucide-react'
import { cn } from 'cn'
import { Skeleton } from '@/components/ui/skeleton'

interface ProductImageProps {
  src?: string
  alt: string
  sizes: string
  eager?: boolean
  className?: string
}

type ImageStatus = 'loading' | 'loaded' | 'error'

export function ProductImage({ src, alt, sizes, eager = false, className }: ProductImageProps) {
  const t = useTranslations('ProductDetail')
  const [status, setStatus] = useState<ImageStatus>(src ? 'loading' : 'error')

  const imageRef = useCallback((node: HTMLImageElement | null) => {
    if (node?.complete) setStatus(node.naturalWidth > 0 ? 'loaded' : 'error')
  }, [])

  if (!src || status === 'error') {
    return (
      <div className="flex h-full w-full items-center justify-center text-on-surface-muted">
        <ImageOff aria-hidden="true" className="size-6" />
        <span className="sr-only">{t('noImage')}</span>
      </div>
    )
  }

  return (
    <>
      <Image
        ref={imageRef}
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        loading={eager ? 'eager' : 'lazy'}
        fetchPriority={eager ? 'high' : undefined}
        onLoad={() => setStatus('loaded')}
        onError={() => setStatus('error')}
        className={cn(
          'object-cover transition-opacity duration-surface-enter ease-state-change',
          status === 'loaded' ? 'opacity-100' : 'opacity-0',
          className
        )}
      />
      {status === 'loading' && (
        <Skeleton
          role="status"
          aria-label={t('loadingImage')}
          className="absolute inset-0 z-10 rounded-none! bg-surface-hover!"
        />
      )}
    </>
  )
}
