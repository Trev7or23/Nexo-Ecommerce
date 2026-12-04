import { Container } from '@components/shared/container'
import { ProductBreadcrumb } from '@components/product/product-breadcrumb'
import { ProductGallery } from '@components/product/product-gallery'
import { ProductInfo } from '@components/product/product-info'
import { RelatedProducts } from '@components/product/related-products'
import type { ProductDto } from '@/modules/products/dtos'

interface ProductDetailProps {
  product: ProductDto
  relatedProducts: ProductDto[]
  locale: string
}

export function ProductDetail({ product, relatedProducts, locale }: ProductDetailProps) {
  return (
    <Container className="flex flex-col gap-xl py-xl md:gap-2xl md:py-2xl">
      <ProductBreadcrumb product={product} />

      <section
        aria-labelledby="product-title"
        className="grid grid-cols-1 items-start gap-xl lg:grid-cols-2 lg:gap-2xl"
      >
        <ProductGallery images={product.images} productName={product.name} />
        <ProductInfo product={product} locale={locale} />
      </section>

      <RelatedProducts products={relatedProducts} locale={locale} />
    </Container>
  )
}
