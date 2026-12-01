import { products } from '@/db/schema'
import data from './data.json' with { type: 'json' }
import { db } from '@/db'
import slugify from 'slugify'

async function seed() {
  console.log(`Encontrados ${data.products.length} Productos`)

  for (const product of data.products) {
    const { title, category, eta, inStock, price, rating, specs, popular } = product
    const slug = slugify(title, { lower: true, strict: true })
    await db
      .insert(products)
      .values({
        slug,
        name: title,
        description: specs,
        inStock,
        rating,
        eta,
        popular,
        price,
        category,
      })
      .onConflictDoNothing()
  }

  console.log('Seed Completado!')
  process.exit(0)
}

seed().catch((err) => {
  console.error('Error en el seed', err)
  process.exit(1)
})
