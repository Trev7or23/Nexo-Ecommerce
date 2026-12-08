// @vitest-environment jsdom

import { cleanup, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import type { ProductDto } from '@/modules/products/dtos'
import SearchEmptyState from './search-empty-state'
import SearchResultsList from './search-results-list'

vi.mock('next-intl', () => ({
  useTranslations: () => (key: string, values?: Record<string, unknown>) => {
    if (values && 'percent' in values) return `${key}:${values.percent}`
    if (values && 'count' in values) return `${key}:${values.count}`
    if (values && 'query' in values) return `${key}:${values.query}`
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
    images: [{ id: 1, url: '/lamp-1.jpg' }],
    ...overrides,
  }
}

afterEach(() => {
  cleanup()
})

describe('SearchResultsList', () => {
  it('renders product rows with name, category, and link', () => {
    render(<SearchResultsList products={[product()]} locale="en" />)

    const link = screen.getByRole('link', { name: /Anodized Desk Lamp/ })
    expect(link.getAttribute('href')).toBe('/product/anodized-desk-lamp')
    expect(screen.getByRole('heading', { level: 2, name: 'Anodized Desk Lamp' })).toBeTruthy()
    expect(screen.getByText('Lighting')).toBeTruthy()
  })

  it('renders discount badge, original price, and discounted price', () => {
    render(<SearchResultsList products={[product()]} locale="en" />)

    expect(screen.getByText('discount:20')).toBeTruthy()
    expect(screen.getByText('$149.00')).toBeTruthy()
    expect(screen.getByText('$119.20')).toBeTruthy()
  })

  it('renders only the price when there is no discount', () => {
    render(
      <SearchResultsList
        products={[
          product({ id: 2, slug: 'merino-desk-mat', name: 'Merino Desk Mat', discount: null }),
        ]}
        locale="en"
      />
    )

    expect(screen.getByText('$149.00')).toBeTruthy()
    expect(screen.queryByText(/^discount:/)).toBeNull()
    expect(screen.queryByText('$119.20')).toBeNull()
  })
})

describe('SearchEmptyState', () => {
  it('renders the empty title, description, and back-to-home link', () => {
    render(<SearchEmptyState />)

    expect(screen.getByRole('heading', { level: 2, name: 'noResults' })).toBeTruthy()
    expect(screen.getByText('emptyDescription')).toBeTruthy()
    expect(screen.getByRole('link', { name: 'backToHome' }).getAttribute('href')).toBe('/')
  })
})
