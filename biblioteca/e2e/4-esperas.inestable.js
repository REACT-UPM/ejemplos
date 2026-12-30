// POR QUÉ UN TEST FALLA UNAS VECES SÍ Y OTRAS NO
// Los tres comprueban lo mismo. El servidor tarda cada vez un tiempo distinto,
// entre 200 y 800 ms, como los de verdad.
//
//   npm run e2e:inestable     repite cada uno diez veces
import { expect, test } from "@playwright/test";

test("MAL: una espera fija", async ({ page }) => {
  await page.goto("/");
  await page.waitForTimeout(500); // medio segundo: a veces basta y a veces no
  expect(await page.getByRole("article").count()).toBeGreaterThan(0);
});

test("MAL: mirar una sola vez", async ({ page }) => {
  await page.goto("/");
  await page.waitForTimeout(500);
  // isVisible contesta lo que hay ahora mismo. No espera.
  expect(await page.getByRole("heading", { name: "Dune" }).isVisible()).toBe(true);
});

test("BIEN: esperar a lo que tiene que pasar", async ({ page }) => {
  await page.goto("/");
  // El await va delante de expect. Playwright vuelve a mirar hasta que se
  // cumple, o hasta los 5 segundos. Si tarda 200 ms, sigue a los 200 ms.
  await expect(page.getByRole("heading", { name: "Dune" })).toBeVisible();
});
