// import 'server-only'

import { drizzle as drizzleNeonHttp } from 'drizzle-orm/neon-http'
import { neon } from '@neondatabase/serverless'
import * as schema from '@db/schema'

import * as dotenv from 'dotenv'
dotenv.config({ path: '.env.local' })

const url = process.env.DATABASE_URL!

const sql = neon(url)
export const db = drizzleNeonHttp({ client: sql, schema })
