import { products } from '@/db/schema'
import data from './data.json' with { type: 'json' }
import slugify from 'slugify'
import postgres from 'postgres'
import * as schema from '@/db/schema'
import { drizzle } from 'drizzle-orm/postgres-js'
import * as dotenv from 'dotenv'
import { inArray, sql } from 'drizzle-orm'
dotenv.config({ path: '.env.local' })

type productInsert = typeof products.$inferInsert

async function seed() {
  const url = process.env.DATABASE_URL!
  const client = postgres(url)
  const db = drizzle(client, { schema })

  console.log(`Encontrados ${data.products.length} Productos`)

  // 1. Insertar/actualizar productos y recuperar TODOS los ids
  const inserted = await db
    .insert(schema.products)
    .values(
      data.products.map(({ title, specs, inStock, rating, popular, eta, category, price }) => ({
        slug: slugify(title, { lower: true, strict: true }),
        name: title,
        description: Array.isArray(specs) ? specs.join(', ') : specs,
        inStock,
        rating,
        eta,
        popular,
        price: String(price / 92.9), // INR To USD
        category,
      })) as productInsert[]
    )
    .onConflictDoUpdate({
      target: schema.products.slug,
      set: {
        name: sql`excluded.name`,
        description: sql`excluded.description`,
        inStock: sql`excluded.in_stock`,
        rating: sql`excluded.rating`,
        eta: sql`excluded.eta`,
        popular: sql`excluded.popular`,
        price: sql`excluded.price`,
        category: sql`excluded.category`,
      },
    })
    .returning({ id: schema.products.id, slug: schema.products.slug })

  // 2. Mapa slug -> id para asociar imágenes
  const idBySlug = new Map(inserted.map((p) => [p.slug, p.id]))

  // 3. Construir filas de productImages
  const imageRows: { productId: number; url: string }[] = []

  for (const product of data.products) {
    const slug = slugify(product.title, { lower: true, strict: true })
    const productId = idBySlug.get(slug)
    if (!productId) {
      console.warn(`⚠️  Sin id para ${slug}, se omiten sus imágenes`)
      continue
    }

    for (const url of product.imgs ?? []) {
      imageRows.push({ productId, url })
    }
  }

  // 4. Insertar imágenes (idempotente: borra las previas de esos productos)
  if (imageRows.length > 0) {
    const productIds = [...new Set(imageRows.map((r) => r.productId))]
    await db.delete(schema.productImages).where(inArray(schema.productImages.productId, productIds))

    await db.insert(schema.productImages).values(imageRows)
  }

  console.log(`Seed Completado! ${inserted.length} productos, ${imageRows.length} imágenes`)
  process.exit(0)
}

seed().catch((err) => {
  console.error('Error en el seed', err)
  process.exit(1)
})
