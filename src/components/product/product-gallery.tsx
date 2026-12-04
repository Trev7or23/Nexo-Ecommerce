'use client'

import { useState } from 'react'
import { useTranslations } from 'next-intl'
import { cn } from 'cn'
import type { ProductImageDto } from '@/modules/products/dtos'
import { ProductImage } from '@components/product/product-image'

interface ProductGalleryProps {
  images: ProductImageDto[]
  productName: string
}

export function ProductGallery({ images, productName }: ProductGalleryProps) {
  const t = useTranslations('ProductDetail')
  const [selectedIndex, setSelectedIndex] = useState(0)
  const activeImage = images[selectedIndex]

  return (
    <div className="flex flex-col gap-sm md:gap-md" role="group" aria-label={t('galleryLabel')}>
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-md border border-outline bg-surface-container">
        <ProductImage
          key={activeImage?.id ?? 'empty'}
          src={activeImage?.url}
          alt={productName}
          sizes="(min-width: 1024px) 50vw, 100vw"
          eager
        />
      </div>

      {images.length > 1 && (
        <div className="grid grid-cols-3 gap-sm md:gap-md">
          {images.map((image, index) => {
            const active = selectedIndex === index

            return (
              <button
                key={image.id}
                type="button"
                aria-label={t('viewImage', { index: index + 1 })}
                aria-pressed={active}
                onClick={() => setSelectedIndex(index)}
                className={cn(
                  'relative aspect-[4/3] overflow-hidden rounded border bg-surface-container transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-focus-ring',
                  active
                    ? 'border-outline-hover ring-1 ring-focus-ring'
                    : 'border-outline hover:border-outline-hover'
                )}
              >
                <ProductImage src={image.url} alt="" sizes="(min-width: 1024px) 16vw, 33vw" />
              </button>
            )
          })}
        </div>
      )}
    </div>
  )
}
