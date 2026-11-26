import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    // '@/x' -> '<project>/src/x' (Vite resolves a leading slash from the project root)
    alias: { '@': '/src' },
  },
})
