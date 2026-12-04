import 'server-only'

import { drizzle } from 'drizzle-orm/postgres-js'
import postgres from 'postgres'
import * as schema from '@db/schema'

const url = process.env.DATABASE_URL!
const client = postgres(url)
export const db = drizzle(client, { schema })
