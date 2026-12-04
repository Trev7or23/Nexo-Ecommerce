// @vitest-environment jsdom

import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import type { ProductDto } from '@/modules/products/dtos'
import { ProductBreadcrumb } from '@components/product/product-breadcrumb'
import { ProductGallery } from '@components/product/product-gallery'
import { ProductInfo } from '@components/product/product-info'
import { RelatedProducts } from '@components/product/related-products'

vi.mock('next-intl', () => ({
  useTranslations: () => (key: string, values?: Record<string, unknown>) => {
    if (values && 'percent' in values) return `${key}:${values.percent}`
    if (values && 'index' in values) return `${key}:${values.index}`
    return key
  },
}))

vi.mock('@/i18n/navigation', () => ({
  Link: ({ href, children, ...props }: { href: string; children: React.ReactNode }) => (
    <a href={href} {...props}>
      {children}
    </a>
  ),
}))

function product(overrides: Partial<ProductDto> = {}): ProductDto {
  return {
    id: 1,
    slug: 'anodized-desk-lamp',
    name: 'Anodized Desk Lamp',
    description: 'Precision-machined aluminum lamp.',
    inStock: 10,
    rating: 4.5,
    eta: 3,
    popular: false,
    price: '149.00',
    discount: 20,
    category: 'Lighting',
    createdAt: '2026-01-01T00:00:00.000Z',
    images: [
      { id: 1, url: '/lamp-1.jpg' },
      { id: 2, url: '/lamp-2.jpg' },
    ],
    ...overrides,
  }
}

afterEach(() => {
  cleanup()
})

describe('ProductBreadcrumb', () => {
  it('renders an ordered breadcrumb trail with the current product marked', () => {
    render(<ProductBreadcrumb product={product()} />)

    const nav = screen.getByRole('navigation', { name: 'breadcrumbsLabel' })
    expect(nav.querySelector('ol')).toBeTruthy()
    expect(screen.getByRole('link', { name: 'home' }).getAttribute('href')).toBe('/')
    expect(screen.getByRole('link', { name: 'Lighting' }).getAttribute('href')).toBe(
      '/?category=Lighting'
    )
    expect(screen.getByText('Anodized Desk Lamp').getAttribute('aria-current')).toBe('page')
  })
})

describe('ProductGallery', () => {
  it('switches the active thumbnail when another image is selected', () => {
    render(<ProductGallery images={product().images} productName="Anodized Desk Lamp" />)

    const [first, second] = screen.getAllByRole('button')

    expect(first.getAttribute('aria-pressed')).toBe('true')
    expect(second.getAttribute('aria-pressed')).toBe('false')

    fireEvent.click(second)

    expect(first.getAttribute('aria-pressed')).toBe('false')
    expect(second.getAttribute('aria-pressed')).toBe('true')
  })
})

describe('ProductInfo', () => {
  it('renders the discounted price, original price, and disabled checkout action', () => {
    render(<ProductInfo product={product()} locale="en" />)

    expect(screen.getByRole('heading', { level: 1, name: 'Anodized Desk Lamp' })).toBeTruthy()
    expect(screen.getByText('$119.20')).toBeTruthy()
    expect(screen.getByText('$149.00')).toBeTruthy()
    expect(screen.getByText('discount:20')).toBeTruthy()

    const button = screen.getByRole('button', { name: 'addToCart' })
    expect((button as HTMLButtonElement).disabled).toBe(true)
    expect(button.getAttribute('aria-describedby')).toBe('cart-tooltip')
    expect(screen.getByRole('tooltip').textContent).toContain('checkoutDisabled')
  })
})

describe('RelatedProducts', () => {
  it('renders related product links and prices', () => {
    render(
      <RelatedProducts
        locale="en"
        products={[
          product({
            id: 2,
            slug: 'merino-desk-mat',
            name: 'Merino Desk Mat',
            price: '54.00',
            discount: null,
          }),
        ]}
      />
    )

    expect(screen.getByRole('heading', { name: 'relatedProducts' })).toBeTruthy()
    expect(screen.getByRole('link', { name: /Merino Desk Mat/ }).getAttribute('href')).toBe(
      '/product/merino-desk-mat'
    )
    expect(screen.getByText('$54.00')).toBeTruthy()
  })
})
