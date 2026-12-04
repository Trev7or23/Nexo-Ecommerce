// @vitest-environment jsdom

import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import type { ProductDto } from '@/modules/products/dtos'

const { getProductsMock } = vi.hoisted(() => ({ getProductsMock: vi.fn() }))

vi.mock('next-intl', () => ({
  useTranslations: () => (key: string) => key,
}))

vi.mock('@/modules/products/actions', () => ({
  getProducts: getProductsMock,
}))

vi.mock('./home-search', () => ({
  HomeSearch: () => <div data-testid="search" />,
}))

vi.mock('./category-chips', () => ({
  CategoryChips: ({
    categories,
    value,
    onChange,
  }: {
    categories: string[]
    value: string | null
    onChange: (category: string | null) => void
  }) => (
    <div>
      <button type="button" onClick={() => onChange(null)}>
        all
      </button>
      {categories.map((category) => (
        <button key={category} type="button" onClick={() => onChange(category)}>
          {category}
        </button>
      ))}
      <span data-testid="active-category">{value ?? 'all'}</span>
    </div>
  ),
}))

vi.mock('./product-grid', () => ({
  ProductGrid: ({ products }: { products: ProductDto[] }) => (
    <div data-testid="product-grid">
      {products.map((product) => (
        <span key={product.id}>{product.name}</span>
      ))}
    </div>
  ),
}))

vi.mock('./product-grid-skeleton', () => ({
  ProductGridSkeleton: () => <div data-testid="product-grid-skeleton" />,
}))

vi.mock('./empty-state', () => ({
  EmptyState: () => <div data-testid="empty-state" />,
}))

import { HomeCatalog } from '@components/home/home-catalog'

function product(id: number, name: string, category: string): ProductDto {
  return {
    id,
    slug: `product-${id}`,
    name,
    description: '',
    inStock: 1,
    rating: null,
    eta: null,
    popular: false,
    price: '10.00',
    discount: null,
    category,
    createdAt: '2026-01-01T00:00:00.000Z',
    images: [],
  }
}

beforeEach(() => {
  getProductsMock.mockReset()
  window.history.replaceState({}, '', '/')
})

afterEach(() => {
  cleanup()
})

describe('HomeCatalog categories', () => {
  it('fetches page one for the selected category and updates the URL', async () => {
    getProductsMock.mockResolvedValue({
      items: [product(2, 'Phone', 'Mobiles')],
      page: 1,
      pageSize: 20,
      total: 1,
      totalPages: 1,
      hasNextPage: false,
      hasPreviousPage: false,
    })

    render(
      <HomeCatalog
        initialProducts={[product(1, 'Hoodie', 'Clothings')]}
        initialPage={1}
        initialHasNextPage
        initialCategory={null}
        categories={['Books', 'Mobiles']}
      />
    )

    fireEvent.click(screen.getByRole('button', { name: 'Mobiles' }))

    expect(screen.getByTestId('product-grid-skeleton')).toBeTruthy()
    await waitFor(() => expect(screen.getByText('Phone')).toBeTruthy())

    expect(getProductsMock).toHaveBeenCalledWith({
      page: 1,
      pageSize: 20,
      category: 'Mobiles',
    })
    expect(window.location.search).toBe('?category=Mobiles')
    expect(screen.queryByText('Hoodie')).toBeNull()
  })

  it('loads the next page for the active category', async () => {
    getProductsMock.mockResolvedValue({
      items: [product(2, 'Phone 2', 'Mobiles')],
      page: 2,
      pageSize: 20,
      total: 21,
      totalPages: 2,
      hasNextPage: false,
      hasPreviousPage: true,
    })

    render(
      <HomeCatalog
        initialProducts={[product(1, 'Phone 1', 'Mobiles')]}
        initialPage={1}
        initialHasNextPage
        initialCategory="Mobiles"
        categories={['Books', 'Mobiles']}
      />
    )

    fireEvent.click(screen.getByRole('button', { name: 'loadMore' }))

    await waitFor(() => expect(screen.getByText('Phone 2')).toBeTruthy())

    expect(getProductsMock).toHaveBeenCalledWith({
      page: 2,
      pageSize: 20,
      category: 'Mobiles',
    })
    expect(window.location.search).toBe('?category=Mobiles&page=2')
  })
})
