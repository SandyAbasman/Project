import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  // Explicit SPA so the production bundle matches Vercel’s static + rewrite setup (deep links / refresh).
  appType: 'spa',
  base: '/',
  plugins: [react()],
  build: {
    outDir: 'dist',
    chunkSizeWarningLimit: 1600,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules')) {
            if (id.includes('@reduxjs/toolkit') || id.includes('/redux')) {
              return 'redux-vendor'
            }
            if (id.includes('html2canvas') || id.includes('jspdf')) {
              return 'pdf-vendor'
            }
          }
        },
      },
    },
  },
  test: {
    globals: true,
    environment: "jsdom",
    setupFiles: ["./tests/setup.js"],
    include: ["tests/**/*.{test,spec}.{js,jsx,ts,tsx}"],
  },
})