import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

export default defineConfig({
  base: './',
  build: {
    outDir: '../../../dist/Projects/Task Manager',
    emptyOutDir: false,
  },
  plugins: [react(), tailwindcss()],
})
