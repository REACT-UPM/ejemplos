// Un servidor pequeño para que la aplicación tenga con quién hablar.
// Va dentro del servidor de desarrollo de Vite (se añade en vite.config.js),
// así que se arranca con npm run dev y las peticiones se ven en Network.
//
//   GET   /api/libros          200 con la lista de libros
//   POST  /api/libros          201 con el libro creado, o 400 si faltan datos
//   GET   /api/prestamos       200 con la lista de préstamos (para el ejercicio)
//   PATCH /api/prestamos/:id   200 con el préstamo cambiado, o 404
//
// Los datos están en memoria: al reiniciar Vite vuelven a ser los del principio.
import libros from "./libros.json" with { type: "json" };

const prestamos = [
  { id: 1, titulo: "Nada", persona: "Ana", vence: "2026-12-10", devuelto: false },
  { id: 2, titulo: "La colmena", persona: "Luis", vence: "2030-01-20", devuelto: false },
  { id: 3, titulo: "El Jarama", persona: "Marta", vence: "2026-11-30", devuelto: true },
  { id: 4, titulo: "Rayuela", persona: "Ana", vence: "2030-02-01", devuelto: false },
];

// Tarda entre 200 y 800 ms, como un servidor de verdad: nunca lo mismo
const espera = () => new Promise((listo) => setTimeout(listo, 200 + Math.random() * 600));

async function leerJson(req) {
  let texto = "";
  for await (const trozo of req) texto += trozo;
  return JSON.parse(texto);
}

function responder(res, estado, cuerpo) {
  res.statusCode = estado;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.end(JSON.stringify(cuerpo));
}

async function crearLibro(req, res) {
  const { titulo, autor, anio } = await leerJson(req);

  // El formulario ya lo comprueba, pero a un servidor le puede escribir cualquiera
  if (typeof titulo !== "string" || titulo.trim() === "" || !Number.isInteger(anio)) {
    return responder(res, 400, { error: "Hacen falta el título y el año" });
  }

  // El id lo pone el servidor: es el único que sabe cuáles están usados
  const nuevo = { id: Math.max(...libros.map((l) => l.id)) + 1, titulo: titulo.trim(), anio };
  if (autor) nuevo.autor = autor;
  libros.push(nuevo);
  return responder(res, 201, nuevo);
}

async function cambiarPrestamo(req, res, id) {
  const prestamo = prestamos.find((p) => p.id === id);
  if (!prestamo) return responder(res, 404, { error: "Ese préstamo no existe" });

  const { devuelto } = await leerJson(req);
  prestamo.devuelto = devuelto === true;
  return responder(res, 200, prestamo);
}

async function atender(req, res) {
  await espera();
  // Aquí la URL llega sin /api: /libros, /prestamos o /prestamos/3
  const [, recurso, id] = req.url.split("?")[0].split("/");

  try {
    switch (`${req.method} ${recurso}`) {
      case "GET libros":
        return responder(res, 200, libros);
      case "POST libros":
        return await crearLibro(req, res);
      case "GET prestamos":
        return responder(res, 200, prestamos);
      case "PATCH prestamos":
        return await cambiarPrestamo(req, res, Number(id));
      default:
        return responder(res, 404, { error: "No encontrado" });
    }
  } catch {
    // Lo que ha llegado no era JSON
    return responder(res, 400, { error: "Petición no válida" });
  }
}

export default function servidorDeLibros() {
  return {
    name: "servidor-de-libros",
    configureServer: (server) => {
      server.middlewares.use("/api", atender);
    },
    configurePreviewServer: (server) => {
      server.middlewares.use("/api", atender);
    },
  };
}
