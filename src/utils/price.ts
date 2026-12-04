export const CURRENCY = 'USD'

export function formatPrice(value: string | number, locale: string): string {
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency: CURRENCY,
  }).format(Number(value))
}

export function getDiscountedPrice(price: string, discount: number | null): string | null {
  if (discount == null || discount <= 0) return null
  return (Number(price) * (1 - discount / 100)).toFixed(2)
}
