import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'
import { resolve } from 'path'

// Unit/smoke tests run in Node. Integration tests hit the external DB and are
// opt-in via `bun run test:integration`. When component tests are added later,
// introduce a `dom` project with `environment: 'jsdom'` and a setup file.
export default defineConfig({
  resolve: {
    tsconfigPaths: true,
    alias: {
      'server-only': resolve(import.meta.dirname, './tests/server-only-stub.ts'),
    },
  },
  plugins: [react()],
  test: {
    server: {
      deps: {
        inline: ['next-intl'],
      },
    },
    projects: [
      {
        test: {
          name: 'unit',
          environment: 'node',
          include: ['src/**/*.test.{ts,tsx}', 'src/**/test.{ts,tsx}'],
        },
      },
      {
        test: {
          name: 'integration',
          environment: 'node',
          include: ['tests/integration/**/*.test.ts'],
          testTimeout: 15000,
        },
      },
    ],
  },
})
