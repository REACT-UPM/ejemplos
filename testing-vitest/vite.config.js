import react from "@vitejs/plugin-react";
// defineConfig de vitest/config admite, además, la sección test
import { defineConfig } from "vitest/config";

export default defineConfig({
  plugins: [react()],
  test: {
    // Un DOM simulado: los tests corren en Node, no en un navegador
    environment: "jsdom",
    // describe, test, expect y vi sin importarlos. Testing Library lo necesita
    // para limpiar el DOM sola después de cada test.
    globals: true,
    // Se ejecuta antes de cada fichero de test
    setupFiles: "./vitest.setup.js",
    coverage: { include: ["src/**/*.{js,jsx}"], exclude: ["src/main.jsx"] },
  },
});
