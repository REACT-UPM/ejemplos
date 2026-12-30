import { defineConfig, devices } from "@playwright/test";

// https://playwright.dev/docs/test-configuration
export default defineConfig({
  testDir: "./e2e",

  // Playwright arranca la aplicación, espera a que conteste y la para al final.
  // Si ya la tienes arrancada con npm run dev, usa esa.
  webServer: {
    command: "npm run dev",
    url: "http://localhost:5173",
    reuseExistingServer: true,
  },

  use: {
    // Así en los tests se escribe page.goto("/") y no la dirección entera
    baseURL: "http://localhost:5173",
    // Si un test falla, se guarda una grabación de todo lo que ha pasado
    trace: "retain-on-failure",
  },

  // El informe se escribe siempre y se abre con npm run e2e:informe
  reporter: [["list"], ["html", { open: "never" }]],

  projects: [
    {
      name: "chromium",
      testMatch: "*.spec.js",
      use: { ...devices["Desktop Chrome"] },
    },
    {
      // Aparte: son tests mal escritos a propósito, para ver cómo fallan a ratos
      name: "inestable",
      testMatch: "*.inestable.js",
      use: { ...devices["Desktop Chrome"] },
    },
  ],
});
