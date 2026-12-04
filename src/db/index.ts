import 'server-only'

import { drizzle as drizzleNeonHttp } from 'drizzle-orm/neon-http'
import { neon } from '@neondatabase/serverless'
import { drizzle as drizzlePostgresJs } from 'drizzle-orm/postgres-js'

import * as schema from '@db/schema'
import postgres from 'postgres'

const url = process.env.DATABASE_URL!

const isNeon = url.includes('neondb') || url.includes('neon.tech')

let db: ReturnType<typeof drizzleNeonHttp> | ReturnType<typeof drizzlePostgresJs>

if (isNeon) {
  const sql = neon(url)
  db = drizzleNeonHttp({ client: sql, schema })
} else {
  const client = postgres(url)
  db = drizzlePostgresJs(client, { schema })
}

export { db }
