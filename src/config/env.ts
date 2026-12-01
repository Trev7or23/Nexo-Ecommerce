import { createEnv } from '@t3-oss/env-nextjs'
import { z } from 'zod'

export const env = createEnv({
  // 1. Esquema para el Servidor (nunca llega al navegador)
  server: {
    DATABASE_URL: z.url(),
    LOCAL_DATABASE_URL: z.url(),
  },
  client: {},
  runtimeEnv: {
    DATABASE_URL: process.env.DATABASE_URL,
    LOCAL_DATABASE_URL: process.env.LOCAL_DATABASE_URL,
  },
})
