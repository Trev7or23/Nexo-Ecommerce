import { notFound } from 'next/navigation'
import { getProductBySlug, getProducts } from '@modules/products/actions'
import { ProductDetail } from '@components/product/product-detail'

export const instant = false

interface ProductPageProps {
  params: Promise<{ lang: string; slug: string }>
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { lang, slug } = await params
  const product = await getProductBySlug(slug)

  if (!product) notFound()

  const related = await getProducts({
    page: 1,
    pageSize: 7,
    category: product.category,
  })
  const relatedProducts = related.items
    .filter((relatedProduct) => relatedProduct.id !== product.id)
    .slice(0, 6)

  return (
    <main className="flex-1">
      <ProductDetail product={product} relatedProducts={relatedProducts} locale={lang} />
    </main>
  )
}
