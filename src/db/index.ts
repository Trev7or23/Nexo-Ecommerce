import { drizzle } from 'drizzle-orm/postgres-js'
import postgres from 'postgres'
import * as schema from './schema'
import * as dotenv from 'dotenv'
dotenv.config({ path: '.env.local' }) // Carga .env.local por defecto

const url = process.env.DATABASE_URL!
const client = postgres(url)
export const db = drizzle(client, { schema })
