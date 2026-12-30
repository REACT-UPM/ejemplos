import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import servidorDePruebas from './src/errores/servidorDePruebas.js'
import servidorDeLecturas from './src/escribir-datos/servidorDeLecturas.js'

// https://vite.dev/config/
export default defineConfig({
  // servidorDePruebas da las respuestas de /pruebas que usa src/errores
  // servidorDeLecturas guarda los libros de src/escribir-datos
  plugins: [react(), servidorDePruebas(), servidorDeLecturas()],
  server: {
    // Ejemplo src/seguridad/cors: las peticiones a /api las reenvía el servidor de
    // Vite a la API de localhost:3001. Para el navegador es mismo origen.
    proxy: {
      '/api': { target: 'http://localhost:3001', changeOrigin: true }
    }
  }
})
