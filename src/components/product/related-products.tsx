import { useTranslations } from 'next-intl'
import { Card } from '@/components/ui/card'
import { Link } from '@/i18n/navigation'
import type { ProductDto } from '@/modules/products/dtos'
import { ProductImage } from '@components/product/product-image'
import { formatPrice, getDiscountedPrice } from '@utils/price'

interface RelatedProductsProps {
  products: ProductDto[]
  locale: string
}

export function RelatedProducts({ products, locale }: RelatedProductsProps) {
  const t = useTranslations('ProductDetail')

  if (products.length === 0) return null

  return (
    <section
      aria-labelledby="related-products-title"
      className="flex flex-col gap-md border-t border-outline pt-lg"
    >
      <h2 id="related-products-title" className="text-headline-md text-on-surface">
        {t('relatedProducts')}
      </h2>

      <ul className="flex gap-md overflow-x-auto pb-sm md:grid md:grid-cols-6 md:overflow-visible md:pb-0">
        {products.map((product) => {
          const price = getDiscountedPrice(product.price, product.discount) ?? product.price

          return (
            <li key={product.id} className="w-36 shrink-0 md:w-auto">
              <Card className="[--card-spacing:0] h-full overflow-hidden rounded-md! border border-outline! bg-surface-container! ring-0! transition-colors duration-state-change ease-state-change hover:border-outline-hover! hover:bg-surface-hover!">
                <Link
                  href={`/product/${product.slug}`}
                  className="flex h-full flex-col focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-inset focus-visible:ring-focus-ring"
                >
                  <div className="relative aspect-[4/3] overflow-hidden border-b border-outline bg-surface">
                    <ProductImage
                      src={product.images[0]?.url}
                      alt=""
                      sizes="(min-width: 768px) 16vw, 144px"
                    />
                  </div>
                  <div className="flex flex-1 flex-col gap-xs p-sm">
                    <h3 className="text-body-sm text-on-surface">{product.name}</h3>
                    <span className="text-label-sm text-on-surface tabular-nums">
                      {formatPrice(price, locale)}
                    </span>
                  </div>
                </Link>
              </Card>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
