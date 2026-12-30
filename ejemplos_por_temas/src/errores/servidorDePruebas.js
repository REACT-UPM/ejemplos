// Respuestas de mentira para probar los errores de fetch sin depender de
// internet. Las sirve el propio servidor de desarrollo de Vite (se añade en
// vite.config.js), así que en la pestaña Network se ven como peticiones reales.
//
//   /pruebas/libros       200 con la lista de libros
//   /pruebas/404          404 con un JSON que explica el error
//   /pruebas/500          500 con un JSON que explica el error
//   /pruebas/no-es-json   200, pero el contenido es HTML
//   /pruebas/sin-lista    200 con un JSON que no trae la lista
//   /pruebas/inestable    falla la primera vez y funciona la siguiente
const LIBROS = [
  { id: 1, titulo: "Nada" },
  { id: 2, titulo: "La colmena" },
  { id: 3, titulo: "El Jarama" },
];

let intentos = 0;

function responder(res, estado, cuerpo, tipo = "application/json") {
  // Medio segundo de espera, para que dé tiempo a ver «Cargando»
  setTimeout(() => {
    res.statusCode = estado;
    res.setHeader("Content-Type", `${tipo}; charset=utf-8`);
    res.end(tipo === "text/html" ? cuerpo : JSON.stringify(cuerpo));
  }, 500);
}

function atender(req, res) {
  switch (req.url.split("?")[0]) {
    case "/libros":
      return responder(res, 200, LIBROS);
    case "/500":
      return responder(res, 500, { error: "Fallo interno" });
    case "/no-es-json":
      return responder(res, 200, "<h1>Estamos de mantenimiento</h1>", "text/html");
    case "/sin-lista":
      return responder(res, 200, { total: 0 });
    case "/inestable":
      intentos++;
      return intentos % 2 === 1
        ? responder(res, 503, { error: "Servicio no disponible" })
        : responder(res, 200, LIBROS);
    default:
      return responder(res, 404, { error: "No encontrado" });
  }
}

export default function servidorDePruebas() {
  return {
    name: "servidor-de-pruebas",
    configureServer: (server) => {
      server.middlewares.use("/pruebas", atender);
    },
    configurePreviewServer: (server) => {
      server.middlewares.use("/pruebas", atender);
    },
  };
}
