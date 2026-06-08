import { defineConfig } from 'vite'

// Vite automatically picks up postcss.config.js for Tailwind v3
export default defineConfig({
  server: {
    port: 8432,
    strictPort: true,
  },
  build: {
    rollupOptions: {
      input: {
        main: 'index.html',
        about: 'about.html', // optional, add more if needed
      }
    }
  }
})
