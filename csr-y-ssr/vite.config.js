import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/guide/ssr
export default defineConfig({
  plugins: [react()],
})
