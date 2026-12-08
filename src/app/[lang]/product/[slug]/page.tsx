import { notFound } from 'next/navigation'
import { getProducts } from '@modules/products/actions'
import ProductDetail from './_components/detail'
import { getAllProductSlugs, getProductBySlug } from '@/modules/products/queries'

export const instant = false

interface ProductPageProps {
  params: Promise<{ lang: string; slug: string }>
}

export async function generateStaticParams() {
  const slugs = await getAllProductSlugs()

  return slugs.map((slug) => ({ slug }))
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
