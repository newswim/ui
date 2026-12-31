import { defineConfig } from 'vite'

export default defineConfig({
  base: './',
  build: {
    rolldownOptions: {
      onwarn(warning, warn) {
        // The lab is entirely client-rendered. The package audit verifies the unbundled directives.
        if (warning.code === 'MODULE_LEVEL_DIRECTIVE' && warning.message.includes('use client')) {
          return
        }

        warn(warning)
      },
    },
  },
})
