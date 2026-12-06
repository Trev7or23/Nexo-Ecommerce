import type { ProductDto } from '@/modules/products/dtos'
import ProductCard from '@components/home/product/card'

export default function ProductGrid({ products }: { products: ProductDto[] }) {
  return (
    <div className="grid grid-cols-1 gap-md md:grid-cols-3 md:gap-lg">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  )
}
