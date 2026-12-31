import { playwright } from '@vitest/browser-playwright'
import { defineConfig } from 'vitest/config'
import { samples } from './lab/highlight.ts'

export default defineConfig({
  test: {
    projects: [
      { test: { name: 'guidance', include: ['tools/brief/**/*.test.ts'] } },
      { test: { name: 'health', include: ['tools/imports.test.ts'] } },
      { test: { name: 'review', include: ['tools/review.test.ts'], testTimeout: 15_000 } },
      {
        plugins: [samples()],
        test: {
          name: 'components',
          include: ['lab/**/*.test.tsx', 'packages/ui/src/**/*.test.tsx'],
          browser: {
            enabled: true,
            headless: true,
            provider: playwright(),
            instances: [{ browser: 'chromium' }],
          },
        },
      },
    ],
  },
})
