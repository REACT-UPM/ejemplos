// LA RED, SIMULADA
// La página Explorar pregunta a Open Library. Si el test también preguntara,
// fallaría cuando ellos no funcionen, cuando cambien sus datos o sin internet.
// page.route intercepta la petición y contesta en su lugar.
import { expect, test } from "@playwright/test";

// Los dos asteriscos del final: cualquier búsqueda
const OPEN_LIBRARY = "https://openlibrary.org/search.json**";

test("enseña lo que contesta Open Library", async ({ page }) => {
  // Antes de ir a la página: si no, la petición ya habría salido
  await page.route(OPEN_LIBRARY, (ruta) =>
    ruta.fulfill({
      // Con la misma forma que la respuesta de verdad, y un libro sin autor
      json: {
        docs: [
          { key: "/works/1", title: "Dune", author_name: ["Frank Herbert"], first_publish_year: 1965 },
          { key: "/works/2", title: "Lazarillo de Tormes", first_publish_year: 1554 },
        ],
      },
    })
  );

  await page.goto("/explorar");
  await page.getByLabel("Título, autor o tema").fill("novela");
  await page.getByRole("button", { name: "Buscar" }).click();

  await expect(page.getByRole("article")).toHaveCount(2);
  await expect(page.getByText("Frank Herbert (1965)")).toBeVisible();
  await expect(page.getByText("Anónimo (1554)")).toBeVisible();
});

test("si Open Library falla, avisa y deja reintentar", async ({ page }) => {
  // Un interruptor: primero está caído y luego vuelve. A mano sería difícil de probar.
  // No se cuentan las peticiones: cuántas hace la página es cosa suya.
  let caido = true;
  await page.route(OPEN_LIBRARY, (ruta) =>
    caido
      ? ruta.fulfill({ status: 503 })
      : ruta.fulfill({ json: { docs: [{ key: "/works/1", title: "Dune" }] } })
  );

  await page.goto("/explorar?q=dune");
  await expect(page.getByRole("alert")).toContainText("No se han podido cargar");

  caido = false;
  await page.getByRole("button", { name: "Reintentar" }).click();
  await expect(page.getByRole("heading", { name: "Dune" })).toBeVisible();
});

test("si nuestro servidor falla al guardar, no se pierde lo escrito", async ({ page }) => {
  // Solo se simula el POST. Lo demás (continue) va al servidor de verdad.
  await page.route("**/api/libros", (ruta) =>
    ruta.request().method() === "POST" ? ruta.fulfill({ status: 500 }) : ruta.continue()
  );

  await page.goto("/nuevo");
  await page.getByLabel("Nombre").fill("Ana");
  await page.getByRole("button", { name: "Entrar" }).click();
  await page.getByLabel("Título").fill("Niebla");
  await page.getByLabel("Año").fill("1914");
  await page.getByRole("button", { name: "Guardar" }).click();

  await expect(page.getByRole("alert")).toContainText("No se ha guardado");
  await expect(page.getByLabel("Título")).toHaveValue("Niebla");
});
