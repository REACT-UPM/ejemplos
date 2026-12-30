import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    // Puerto fijo: el servidor solo acepta transferencias que vengan de
    // http://localhost:5173 (mira servidor/4-csrf.js)
    port: 5173,
    strictPort: true,
    // Las peticiones a /api las reenvía Vite al servidor. Para el navegador
    // todo es el mismo origen, así que aquí no hace falta CORS.
    proxy: { "/api": "http://localhost:3100" },
  },
});
