// RECORRIDOS COMPLETOS
// Lo que no puede fallar en la aplicación, de principio a fin: pantalla,
// rutas, localStorage y nuestro servidor.
import { expect, test } from "@playwright/test";

test("la búsqueda está en la URL y sobrevive a la recarga", async ({ page }) => {
  await page.goto("/");
  await page.getByLabel("Buscar por título o autor").fill("borges");

  await expect(page).toHaveURL("/?q=borges");
  await page.reload();

  await expect(page.getByRole("article")).toHaveCount(1);
  await expect(page.getByRole("heading", { name: "Ficciones" })).toBeVisible();
});

test("un favorito sigue ahí después de recargar", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Añadir a favoritos: Dune" }).click();

  await page.getByRole("link", { name: "Favoritos (1)" }).click();
  await page.reload();

  await expect(page.getByRole("article")).toHaveCount(1);
  await expect(page.getByRole("heading", { name: "Dune" })).toBeVisible();
});

test("para añadir un libro pide entrar, y después lo guarda", async ({ page }) => {
  // Este test escribe en el servidor, que es el mismo para todos los tests.
  // Con un título distinto cada vez no choca con otro ni consigo mismo.
  const titulo = `Libro de prueba ${Date.now()}`;

  await page.goto("/nuevo");

  // Sin sesión, la ruta protegida manda a Entrar
  await expect(page).toHaveURL("/entrar");
  await page.getByLabel("Nombre").fill("Ana");
  await page.getByRole("button", { name: "Entrar" }).click();

  // Y al entrar vuelve a donde se quería ir
  await expect(page.getByRole("heading", { name: "Nuevo libro" })).toBeVisible();
  await page.getByLabel("Título").fill(titulo);
  await page.getByLabel("Año").fill("2027");
  await page.getByRole("button", { name: "Guardar" }).click();

  // Está en el catálogo: se ha guardado y la lista se ha refrescado
  await expect(page.getByRole("heading", { name: "Catálogo" })).toBeVisible();
  await expect(page.getByRole("heading", { name: titulo })).toBeVisible();
});
