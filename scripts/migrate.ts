import 'dotenv/config' // Asegúrate de cargar las variables de entorno
import { migrate } from 'drizzle-orm/neon-http/migrator'
import * as dotenv from 'dotenv'
import { db } from '@/db'
dotenv.config({ path: '.env.local' }) // Carga .env.local por defecto

// Importante: para migraciones debes usar la cadena de conexión Direct (sin -pooler)

async function main() {
  console.log('⏳ Iniciando migración...')
  await migrate(db, { migrationsFolder: './drizzle' }) // Ajusta la ruta a tu carpeta de migraciones
  console.log('✅ ¡Migración completada!')
  process.exit(0)
}

main().catch((err) => {
  console.error('❌ Migración fallida:', err)
  process.exit(1)
})
