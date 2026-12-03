import { useLocale, useTranslations } from 'next-intl'
import type { ProductDto } from '@/modules/products/product.dto'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import Image from 'next/image'

const CURRENCY = 'INR'

export function ProductCard({ product }: { product: ProductDto }) {
  const locale = useLocale()
  const t = useTranslations('HomePage')

  const price = new Intl.NumberFormat(locale, {
    style: 'currency',
    currency: CURRENCY,
  }).format(Number(product.price))

  console.log(product.images[0])

  return (
    <Card>
      <CardHeader>
        <Image
          src={product.images[0].url}
          width={500}
          height={200}
          alt={`Image of the product ${product.name}`}
        />
        <CardTitle>{product.name}</CardTitle>
        <CardDescription className="capitalize">{product.category}</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-3">
        <p className="line-clamp-2 text-muted-foreground">{product.description}</p>
        <div className="flex items-center justify-between gap-2">
          <span className="font-medium">{price}</span>
          <span className="text-xs text-muted-foreground">
            {t('inStock', { count: product.inStock })}
          </span>
        </div>
      </CardContent>
    </Card>
  )
}
