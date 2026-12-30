// EL PRIMER TEST
// Playwright abre un navegador de verdad, entra en la aplicación y hace lo
// que haría una persona. No sabe que está hecha con React.
import { expect, test } from "@playwright/test";

// page es una pestaña recién abierta. Cada test recibe la suya, sin cookies
// ni localStorage de los demás.
test("busca un libro y abre su ficha", async ({ page }) => {
  // Ir a la página. "/" se completa con baseURL, de playwright.config.js
  await page.goto("/");

  // Actuar. Son las mismas consultas de Testing Library: por papel, por etiqueta...
  await page.getByLabel("Buscar por título o autor").fill("cortázar");
  await page.getByRole("link", { name: "Ver Rayuela" }).click();

  // Comprobar lo que se ve. toBeVisible espera hasta 5 segundos a que aparezca:
  // no hay que decirle cuánto tarda el servidor.
  await expect(page.getByRole("heading", { name: "Rayuela" })).toBeVisible();
  await expect(page.getByText("Autor: Julio Cortázar")).toBeVisible();
});
