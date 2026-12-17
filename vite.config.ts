import { fileURLToPath, URL } from 'node:url'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  build: {
    // <model-viewer> (with three.js) is one ~1 MB chunk, loaded lazily by the best seller card.
    chunkSizeWarningLimit: 1100,
  },
})
