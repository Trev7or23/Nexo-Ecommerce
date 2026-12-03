import * as dotenv from 'dotenv'
import postgres from 'postgres'
import { afterAll, describe, expect, it } from 'vitest'

dotenv.config({ path: '.env.local' })

const connectionString = process.env.DATABASE_URL || undefined

const client = connectionString
  ? postgres(connectionString, { max: 1, connect_timeout: 10 })
  : null

afterAll(async () => {
  if (client) {
    await client.end({ timeout: 5 })
  }
})

describe.skipIf(!connectionString)('external database connection', () => {
  it('responds to a trivial query', async () => {
    const rows = await client!`select 1 as ok`
    expect(rows[0].ok).toBe(1)
  })

  it('reports the connected database name', async () => {
    const rows = await client!`select current_database() as database`
    expect(typeof rows[0].database).toBe('string')
    expect(rows[0].database.length).toBeGreaterThan(0)
  })
})
