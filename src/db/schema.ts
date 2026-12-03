import {
  pgTable,
  serial,
  text,
  numeric,
  integer,
  timestamp,
  real,
  boolean,
} from 'drizzle-orm/pg-core'

export const products = pgTable('products', {
  id: serial('id').primaryKey(),
  slug: text('slug').notNull().unique(),
  name: text('name').notNull(),
  description: text('description').notNull(),
  inStock: integer('in_stock').notNull(),
  rating: real('rating'),
  eta: integer('eta'),
  popular: boolean('popular').default(false),
  price: numeric('price', { precision: 10, scale: 2 }).notNull(),
  discount: integer('discount'),
  category: text('category').notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
})

export const productImages = pgTable('product_images', {
  id: serial('id').primaryKey(),
  productId: integer('product_id')
    .references(() => products.id, { onDelete: 'cascade' })
    .notNull(),
  url: text('url').notNull(),
})
