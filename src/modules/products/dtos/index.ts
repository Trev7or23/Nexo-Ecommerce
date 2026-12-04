export interface PaginatedProductsDto {
  items: ProductDto[]
  page: number
  pageSize: number
  total: number
  totalPages: number
  hasNextPage: boolean
  hasPreviousPage: boolean
}

export interface ProductImageDto {
  id: number
  url: string
}

export interface ProductDto {
  id: number
  slug: string
  name: string
  description: string
  inStock: number
  rating: number | null
  eta: number | null
  popular: boolean | null
  price: string
  discount: number | null
  category: string
  createdAt: string
  images: ProductImageDto[]
}
