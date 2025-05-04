import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  test: {
    globals: true,         // Optional, if you want to use globals like "describe", "it", etc.
    environment: 'jsdom',  // Use jsdom so that browser APIs are available
  },
})