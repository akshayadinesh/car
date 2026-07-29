import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Frontend: http://localhost:5173
// Backend:  http://localhost:3001
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    strictPort: true,
    host: true,
    proxy: {
      '/api': {
        target: 'http://localhost:3001',
        changeOrigin: true,
      },
    },
  },
})
