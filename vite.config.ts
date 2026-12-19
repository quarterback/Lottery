import adapter from '@sveltejs/adapter-static'
import { sveltekit } from '@sveltejs/kit/vite'
import { defineConfig } from 'vitest/config'

export default defineConfig({
  plugins: [
    sveltekit({
      // Fully client-side single-page app. Every path falls back to index.html,
      // which the Vercel and Netlify configs already rewrite to.
      adapter: adapter({ pages: 'dist', assets: 'dist', fallback: 'index.html', strict: false }),
    }),
  ],
  test: {
    environment: 'jsdom',
    globals: true,
    include: ['src/**/*.test.ts'],
  },
})
