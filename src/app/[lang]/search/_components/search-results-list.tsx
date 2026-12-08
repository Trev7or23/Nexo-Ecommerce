import { useTranslations } from 'next-intl'
import Image from 'next/image'
import { ImageOff } from 'lucide-react'
import { Link } from '@/i18n/navigation'
import type { ProductDto } from '@/modules/products/dtos'
import { formatPrice, getDiscountedPrice } from '@utils/price'

interface SearchResultsListProps {
  products: ProductDto[]
  locale: string
}

function ProductRow({ product, locale }: { product: ProductDto; locale: string }) {
  const t = useTranslations('Search')
  const image = product.images[0]?.url
  const discountedPrice = getDiscountedPrice(product.price, product.discount)
  const hasDiscount = discountedPrice != null

  return (
    <li>
      <Link
        href={`/product/${product.slug}`}
        className="flex items-center justify-between gap-sm rounded-md border border-outline bg-surface-container p-sm transition-colors duration-state-change ease-state-change hover:border-outline-hover hover:bg-surface-hover focus-visible:ring-1 focus-visible:ring-focus-ring focus-visible:outline-none active:bg-surface-active md:gap-md md:p-md"
      >
        <div className="flex items-center gap-sm md:gap-md">
          <div className="relative size-14 shrink-0 overflow-hidden rounded border border-outline bg-surface md:size-16">
            {image ? (
              <Image src={image} alt={product.name} fill sizes="64px" className="object-cover" />
            ) : (
              <div className="flex h-full w-full items-center justify-center text-on-surface-muted">
                <ImageOff aria-hidden="true" className="size-6" />
                <span className="sr-only">{t('noImage')}</span>
              </div>
            )}
          </div>
          <div className="flex flex-col gap-xs">
            <h2 className="text-title-md text-on-surface">{product.name}</h2>
            <span className="text-body-sm text-on-surface-muted">{product.category}</span>
          </div>
        </div>
        <div className="flex shrink-0 flex-col-reverse items-end gap-xs md:flex-row md:items-center md:gap-sm">
          {hasDiscount && product.discount != null && (
            <span
              role="status"
              className="inline-flex items-center rounded-sm bg-discount px-sm py-xs text-label-sm text-on-discount tabular-nums"
            >
              {t('discount', { percent: product.discount })}
            </span>
          )}
          {hasDiscount && (
            <span className="hidden text-body-sm text-on-surface-muted line-through tabular-nums md:inline">
              {formatPrice(product.price, locale)}
            </span>
          )}
          <span className="text-label-md text-on-surface tabular-nums">
            {formatPrice(discountedPrice ?? product.price, locale)}
          </span>
        </div>
      </Link>
    </li>
  )
}

export default function SearchResultsList({ products, locale }: SearchResultsListProps) {
  const t = useTranslations('SearchPage')

  return (
    <section aria-label={t('resultsLabel')} className="flex flex-col gap-md">
      <ul className="flex flex-col gap-md">
        {products.map((product) => (
          <ProductRow key={product.id} product={product} locale={locale} />
        ))}
      </ul>
    </section>
  )
}
