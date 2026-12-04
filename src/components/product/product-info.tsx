import { useTranslations } from 'next-intl'
import { Info } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import type { ProductDto } from '@/modules/products/dtos'
import { formatPrice, getDiscountedPrice } from '@utils/price'

interface ProductInfoProps {
  product: ProductDto
  locale: string
}

export function ProductInfo({ product, locale }: ProductInfoProps) {
  const t = useTranslations('ProductDetail')
  const discount = product.discount != null && product.discount > 0 ? product.discount : null
  const discountedPrice = getDiscountedPrice(product.price, discount)

  return (
    <div className="flex flex-col gap-lg">
      <div className="flex flex-col gap-sm">
        <Badge
          variant="outline"
          className="h-auto! rounded-sm! border-outline! bg-surface-container! px-sm! py-xs! text-label-sm! font-normal! text-on-surface-muted!"
        >
          {product.category}
        </Badge>
        <h1
          id="product-title"
          className="text-display-lg-mobile text-on-surface text-balance md:text-display-lg"
        >
          {product.name}
        </h1>
      </div>

      <div className="flex flex-wrap items-center gap-md">
        <span className="text-headline-lg text-on-surface tabular-nums">
          {formatPrice(discountedPrice ?? product.price, locale)}
        </span>
        {discount != null && discountedPrice != null && (
          <>
            <span className="text-body-md text-on-surface-muted line-through tabular-nums">
              {formatPrice(product.price, locale)}
            </span>
            <Badge
              role="status"
              className="h-auto! rounded-sm! bg-discount! px-sm! py-xs! text-label-sm! font-normal! text-on-discount! tabular-nums"
            >
              {t('discount', { percent: discount })}
            </Badge>
          </>
        )}
      </div>

      <p className="max-w-prose text-body-md text-on-surface-muted text-pretty">
        {product.description}
      </p>

      <div className="flex flex-col items-start gap-sm pt-sm">
        <Button
          type="button"
          variant="outline"
          size="lg"
          disabled
          aria-describedby="cart-tooltip"
          className="w-full rounded-[6px]! border-outline! bg-surface-disabled! px-lg! text-label-md! font-semibold! text-on-surface-disabled! hover:bg-surface-disabled! disabled:opacity-100! sm:w-auto"
        >
          {t('addToCart')}
        </Button>
        <div
          id="cart-tooltip"
          role="tooltip"
          className="inline-flex items-center gap-xs rounded border border-outline bg-surface-container px-sm py-xs text-label-sm text-on-surface-muted"
        >
          <Info aria-hidden="true" className="size-3.5 shrink-0" />
          <span>{t('checkoutDisabled')}</span>
        </div>
      </div>
    </div>
  )
}
