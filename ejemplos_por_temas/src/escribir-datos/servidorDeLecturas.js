// Un servidor pequeño que guarda de verdad, para practicar cómo se escriben
// datos sin internet. Va dentro del servidor de desarrollo de Vite (se añade en
// vite.config.js) y sus peticiones se ven en Network como cualquier otra.
//
//   GET    /lecturas        200 con la lista
//   POST   /lecturas        201 con el libro creado
//   PATCH  /lecturas/:id    200 con el libro cambiado (solo los campos enviados)
//   PUT    /lecturas/:id    200 con el libro sustituido entero
//   DELETE /lecturas/:id    204, sin contenido
//
// Con ?fallo=1 en la URL tarda lo mismo pero contesta 500 y no guarda nada.
// Los datos están en memoria: al reiniciar Vite vuelven los del principio.
let siguienteId = 4;
let lecturas = [
  { id: 1, titulo: "Nada", leido: true },
  { id: 2, titulo: "La colmena", leido: false },
  { id: 3, titulo: "El Jarama", leido: false },
];

function responder(res, estado, cuerpo) {
  res.statusCode = estado;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.end(cuerpo === undefined ? undefined : JSON.stringify(cuerpo));
}

async function leerJson(req) {
  let texto = "";
  for await (const trozo of req) texto += trozo;
  return JSON.parse(texto);
}

async function atender(req, res) {
  // Un segundo de espera, para que dé tiempo a ver qué pasa mientras tanto
  await new Promise((listo) => setTimeout(listo, 1000));

  // Aquí la URL llega sin /lecturas: "/", "/3" o "/3?fallo=1"
  const url = new URL(req.url, "http://localhost");
  const id = Number(url.pathname.slice(1));

  if (url.searchParams.has("fallo")) {
    return responder(res, 500, { error: "Fallo a propósito" });
  }
  if (id && !lecturas.some((l) => l.id === id)) {
    return responder(res, 404, { error: "No existe" });
  }

  try {
    switch (req.method) {
      case "GET":
        return responder(res, 200, lecturas);

      case "POST": {
        const { titulo } = await leerJson(req);
        // Aunque el formulario ya lo mire: aquí puede escribir cualquiera
        if (typeof titulo !== "string" || titulo.trim() === "") {
          return responder(res, 400, { error: "Falta el título" });
        }
        const nueva = { id: siguienteId++, titulo: titulo.trim(), leido: false };
        lecturas = [...lecturas, nueva];
        return responder(res, 201, nueva);
      }

      case "PATCH": {
        const { titulo, leido } = await leerJson(req);
        const anterior = lecturas.find((l) => l.id === id);
        const cambiada = {
          id,
          titulo: titulo ?? anterior.titulo,
          leido: leido ?? anterior.leido,
        };
        lecturas = lecturas.map((l) => (l.id === id ? cambiada : l));
        return responder(res, 200, cambiada);
      }

      case "PUT": {
        const { titulo, leido = false } = await leerJson(req);
        const cambiada = { id, titulo, leido };
        lecturas = lecturas.map((l) => (l.id === id ? cambiada : l));
        return responder(res, 200, cambiada);
      }

      case "DELETE":
        lecturas = lecturas.filter((l) => l.id !== id);
        return responder(res, 204);

      default:
        return responder(res, 405, { error: "Método no permitido" });
    }
  } catch {
    return responder(res, 400, { error: "El cuerpo no es JSON" });
  }
}

export default function servidorDeLecturas() {
  return {
    name: "servidor-de-lecturas",
    configureServer: (server) => {
      server.middlewares.use("/lecturas", atender);
    },
    configurePreviewServer: (server) => {
      server.middlewares.use("/lecturas", atender);
    },
  };
}
