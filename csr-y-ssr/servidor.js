// La misma página servida de dos formas:
//
//   http://localhost:3000/csr   el navegador recibe un div vacío
//   http://localhost:3000/ssr   el navegador recibe la página ya pintada
//
// Con ?lento, el JavaScript tarda cuatro segundos en llegar, como con una mala
// conexión. Así se ve qué hay en pantalla mientras tanto.
import fs from "node:fs";
import express from "express";
// Lo genera npm run build a partir de src/entrada-servidor.jsx
import { pintar } from "./dist/servidor/entrada-servidor.js";

const LIBROS = [
  { id: 1, titulo: "Nada", autor: "Carmen Laforet" },
  { id: 2, titulo: "Rayuela", autor: "Julio Cortázar" },
  { id: 3, titulo: "El reino de este mundo", autor: "Alejo Carpentier" },
];

const esperar = (ms) => new Promise((listo) => setTimeout(listo, ms));

// Hace de base de datos: tarda 300 ms
async function pedirLibros() {
  await esperar(300);
  return LIBROS;
}

// index.html tiene dos marcas, <!--html--> y <!--datos-->, que aquí se cambian
// por lo que toque en cada caso
const plantilla = fs.readFileSync("dist/navegador/index.html", "utf-8");
const app = express();

// ?lento: se le pone a la dirección del script, para reconocerlo abajo
function conRetraso(html, req) {
  return "lento" in req.query ? html.replace(/(src="[^"]+\.js)"/, '$1?lento"') : html;
}

// CSR. Lo que se envía es siempre lo mismo: podría ser un fichero.
app.get("/csr", (req, res) => {
  const html = plantilla.replace("<!--html-->", "").replace("<!--datos-->", "");
  res.send(conRetraso(html, req));
});

// SSR. En cada petición: se piden los datos, se pinta la página y se envía.
app.get("/ssr", async (req, res) => {
  const libros = await pedirLibros();

  // Los datos van también en la página, para que React pueda hidratar.
  // Se cambia < para que un título con </script> no pueda cerrar la etiqueta:
  // sería un XSS.
  const json = JSON.stringify(libros).replaceAll("<", "\\u003c");

  const html = plantilla
    .replace("<!--html-->", () => pintar(libros))
    .replace("<!--datos-->", () => `<script id="datos" type="application/json">${json}</script>`);
  res.send(conRetraso(html, req));
});

// Lo que pide el navegador en CSR
app.get("/api/libros", async (req, res) => {
  res.json(await pedirLibros());
});

app.use("/assets", async (req, res, next) => {
  if ("lento" in req.query) await esperar(4000);
  next();
});
app.use(express.static("dist/navegador", { index: false }));

app.get("/", (req, res) => {
  res.send(`<ul>
    <li><a href="/csr">/csr</a>, <a href="/csr?lento">/csr?lento</a></li>
    <li><a href="/ssr">/ssr</a>, <a href="/ssr?lento">/ssr?lento</a></li>
  </ul>`);
});

app.listen(3000, () => console.log("Abre http://localhost:3000"));
