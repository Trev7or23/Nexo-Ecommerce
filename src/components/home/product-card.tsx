'use client'

import { useCallback, useState } from 'react'
import { useLocale, useTranslations } from 'next-intl'
import Image from 'next/image'
import { ImageOff } from 'lucide-react'
import { cn } from 'cn'
import { Link } from '@/i18n/navigation'
import { Skeleton } from '@/components/ui/skeleton'
import type { ProductDto } from '@/modules/products/dtos'
import { formatPrice, getDiscountedPrice } from '@utils/price'
import { useLinkStatus } from 'next/link'
import LinkStatusSync from '../shared/link-status-sync'
import { useNavigationStore } from '@/hooks/use-navigation-store'

interface ProductCardProps {
  product: ProductDto
  className?: string
}

type ImageStatus = 'loading' | 'loaded' | 'error'

function ProductImage({ src, alt }: { src: string; alt: string }) {
  const t = useTranslations('HomeProduct')
  const [status, setStatus] = useState<ImageStatus>('loading')

  const imageRef = useCallback((node: HTMLImageElement | null) => {
    if (node?.complete) setStatus(node.naturalWidth > 0 ? 'loaded' : 'error')
  }, [])

  return (
    <>
      {status === 'error' ? (
        <div className="flex h-full w-full items-center justify-center text-on-surface-muted">
          <ImageOff aria-hidden="true" className="size-6" />
          <span className="sr-only">{t('noImage')}</span>
        </div>
      ) : (
        <>
          <Image
            ref={imageRef}
            src={src}
            alt={alt}
            fill
            sizes="(min-width: 768px) 33vw, 100vw"
            onLoad={() => setStatus('loaded')}
            onError={() => setStatus('error')}
            className={cn(
              'object-cover transition-opacity duration-surface-enter ease-state-change',
              status === 'loaded' ? 'opacity-100' : 'opacity-0'
            )}
          />
          {status === 'loading' && (
            <Skeleton
              role="status"
              aria-label={t('loadingImage')}
              className="absolute inset-0 z-10 rounded-none bg-surface-hover"
            />
          )}
        </>
      )}
    </>
  )
}

export function ProductCard({ product, className }: ProductCardProps) {
  const locale = useLocale()
  const t = useTranslations('HomeProduct')
  const discountedPrice = getDiscountedPrice(product.price, product.discount)
  const image = product.images[0]?.url

  const isNavigating = useNavigationStore((e) => e.isNavigating)

  const Content = () => {
    const { pending } = useLinkStatus()
    return (
      <>
        <div
          className={cn(
            'relative aspect-[4/3] w-full overflow-hidden border-b border-outline bg-surface',
            pending && 'transition-opacity duration-200 opacity-50 pointer-events-none'
          )}
        >
          {image ? (
            <ProductImage src={image} alt={product.name} />
          ) : (
            <div className="flex h-full w-full items-center justify-center text-on-surface-muted">
              <ImageOff aria-hidden="true" className="size-6" />
              <span className="sr-only">{t('noImage')}</span>
            </div>
          )}
          {product.discount != null && product.discount > 0 && (
            <span
              role="status"
              className="absolute top-sm right-sm z-20 rounded-sm bg-discount px-sm py-xs text-label-sm text-on-discount tabular-nums"
            >
              {t('discount', { percent: product.discount })}
            </span>
          )}
        </div>
        <div className="flex flex-1 flex-col justify-between gap-xs p-md">
          <h3 className="text-title-md text-on-surface">{product.name}</h3>
          <div className="flex items-baseline gap-sm">
            <span className="text-label-md text-on-surface tabular-nums">
              {formatPrice(discountedPrice ?? product.price, locale)}
            </span>
            {discountedPrice != null && (
              <span className="text-body-sm text-on-surface-muted line-through tabular-nums">
                {formatPrice(product.price, locale)}
              </span>
            )}
          </div>
        </div>
      </>
    )
  }
  const classes = cn(
    'flex h-full flex-col overflow-hidden rounded-md border border-outline bg-surface-container transition-colors duration-state-change ease-state-change hover:border-outline-hover hover:bg-surface-hover focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-focus-ring',
    className
  )

  return (
    <Link
      href={`/product/${product.slug}`}
      className={classes}
      onClick={(e) => {
        if (isNavigating) e.preventDefault()
      }}
    >
      <LinkStatusSync />
      <Content />
    </Link>
  )
}
