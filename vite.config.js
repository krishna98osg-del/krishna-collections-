import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Vite config - kept minimal for fast dev server on low-end hardware
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    open: true
  },
  build: {
    // Splits vendor code so browser can cache it separately (faster reloads on slow HDD)
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom', 'react-router-dom']
        }
      }
    }
  }
})
