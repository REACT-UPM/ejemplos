import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import servidorDeLibros from './servidor/servidorDeLibros.js'

// https://vite.dev/config/
export default defineConfig({
  // servidorDeLibros contesta a /api: no hace falta arrancar otro programa
  plugins: [react(), servidorDeLibros()],
})
