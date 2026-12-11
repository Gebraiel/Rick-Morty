import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
  server: {
    proxy: {
      '/graphql': {
        target: 'https://rickandmortyapi.com',
        changeOrigin: true,
        secure: true,
      },
    },
  },
})