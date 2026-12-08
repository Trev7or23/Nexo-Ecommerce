import { useTranslations } from 'next-intl'
import { Link } from '@/i18n/navigation'
import type { ProductDto } from '@/modules/products/dtos'

interface Props {
  product: ProductDto
}

export default function ProductBreadcrumb({ product }: Props) {
  const t = useTranslations('ProductDetail')

  const linkClassName =
    'rounded-sm transition-colors duration-state-change ease-state-change hover:text-on-surface focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-focus-ring'

  return (
    <nav aria-label={t('breadcrumbsLabel')}>
      <ol className="flex flex-wrap items-center gap-xs text-body-sm text-on-surface-muted md:gap-sm">
        <li>
          <Link href="/" className={linkClassName}>
            {t('home')}
          </Link>
        </li>
        <li aria-hidden="true" className="select-none">
          /
        </li>
        <li>
          <Link
            href={`/?category=${encodeURIComponent(product.category)}`}
            className={linkClassName}
          >
            {product.category}
          </Link>
        </li>
        <li aria-hidden="true" className="select-none">
          /
        </li>
        <li>
          <span aria-current="page" className="text-on-surface">
            {product.name}
          </span>
        </li>
      </ol>
    </nav>
  )
}
