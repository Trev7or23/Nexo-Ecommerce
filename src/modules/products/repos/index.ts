import { asc, desc, eq, ilike, inArray, InferSelectModel, or, sql } from 'drizzle-orm'
import { db } from '@/db'
import { products, productImages } from '@/db/schema'

type ProductRow = InferSelectModel<typeof products>
type ProductImageRow = InferSelectModel<typeof productImages>

interface ListProductsParams {
  category?: string
  limit: number
  offset: number
}

interface ListProductsResult {
  rows: ProductRow[]
  total: number
}

export async function listProducts({
  category,
  limit,
  offset,
}: ListProductsParams): Promise<ListProductsResult> {
  const where = category ? eq(products.category, category) : undefined

  const [rows, [{ total }]] = await Promise.all([
    db
      .select()
      .from(products)
      .where(where)
      .orderBy(desc(products.createdAt), desc(products.id))
      .limit(limit)
      .offset(offset),
    db
      .select({ total: sql<number>`count(*)::int` })
      .from(products)
      .where(where),
  ])

  return { rows, total }
}

export async function findProductBySlug(slug: string): Promise<ProductRow | null> {
  const [row] = await db.select().from(products).where(eq(products.slug, slug)).limit(1)

  return row ?? null
}

export async function findAllSlugs() {
  const rows = await db.select({ slug: products.slug }).from(products)

  return rows.map((r) => r.slug)
}

export async function searchProducts({
  query,
  limit,
}: {
  query: string
  limit: number
}): Promise<ProductRow[]> {
  const pattern = `%${query}%`
  const where = or(ilike(products.name, pattern), ilike(products.category, pattern))

  return db
    .select()
    .from(products)
    .where(where)
    .orderBy(desc(products.popular), desc(products.createdAt), desc(products.id))
    .limit(limit)
}

export async function listProductCategories(): Promise<string[]> {
  const rows = await db
    .selectDistinct({ category: products.category })
    .from(products)
    .orderBy(asc(products.category))

  return rows.map((row) => row.category)
}

export async function listImagesByProductIds(
  productIds: number[]
): Promise<Map<number, ProductImageRow[]>> {
  if (productIds.length === 0) return new Map()

  const rows = await db
    .select()
    .from(productImages)
    .where(inArray(productImages.productId, productIds))

  const imagesByProductId = new Map<number, ProductImageRow[]>()
  for (const row of rows) {
    const bucket = imagesByProductId.get(row.productId)
    if (bucket) {
      bucket.push(row)
    } else {
      imagesByProductId.set(row.productId, [row])
    }
  }

  return imagesByProductId
}
