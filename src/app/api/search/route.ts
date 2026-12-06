import { NextResponse } from 'next/server'
import { searchProducts } from '@modules/products/services'
import { searchProductsInputSchema } from '@modules/products/schemas'

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const q = searchParams.get('q')
  const limitRaw = searchParams.get('limit')

  const limit = limitRaw == null ? undefined : Number(limitRaw)
  const parsed = searchProductsInputSchema.safeParse({
    q: q ?? '',
    ...(limit != null && Number.isFinite(limit) ? { limit } : {}),
  })

  if (!parsed.success) {
    return NextResponse.json({ error: 'Invalid query' }, { status: 400 })
  }

  try {
    const items = await searchProducts(parsed.data)
    return NextResponse.json({ items })
  } catch {
    return NextResponse.json({ error: 'Search failed' }, { status: 500 })
  }
}
