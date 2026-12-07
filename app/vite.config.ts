import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Use /build for hashed bundles so /assets stays free for Matrix + static files.
export default defineConfig({
  plugins: [react()],
  build: {
    assetsDir: 'build',
  },
})
