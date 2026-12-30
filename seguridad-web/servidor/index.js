// Arranca dos programas distintos en el mismo terminal:
//
//   http://localhost:3100   nuestro servidor (la API de la aplicación)
//   http://127.0.0.1:4100   la web del atacante
//
// Todo es local y los datos son inventados.
//
// ¿Por qué el atacante está en 127.0.0.1 y no en localhost con otro puerto?
// Porque para las cookies el puerto no cuenta: localhost:3100 y localhost:4100
// son el mismo sitio. localhost y 127.0.0.1, en cambio, son sitios distintos,
// igual que lo serían tubanco.es y malo.com.
import { existsSync } from "node:fs";
import cookieParser from "cookie-parser";
import express from "express";
import { arrancarAtacante } from "../atacante/index.js";
import { reiniciarDatos } from "./datos.js";
import { rutasSesion } from "./sesion.js";
import { rutasXss } from "./1-xss.js";
import { rutasPermisos } from "./3-permisos.js";
import { rutasCsrf } from "./4-csrf.js";
import { rutasIa } from "./6-ia.js";

const app = express();
app.disable("x-powered-by"); // no hace falta contar qué servidor usamos
app.disable("etag"); // así el terminal enseña siempre 200, y no 304

app.use(cookieParser());
app.use(express.json({ limit: "10kb" }));
app.use(express.urlencoded({ extended: false, limit: "10kb" })); // formularios HTML

app.use("/api", (req, res, next) => {
  // Son datos de una persona: que no se queden guardados en ninguna caché
  res.set("Cache-Control", "no-store");
  // Escribe en el terminal cada petición a la API y de dónde viene
  res.on("finish", () => {
    const origen = req.get("origin") ?? "(sin Origin)";
    console.log(`${req.method} ${req.originalUrl}  desde ${origen}  -> ${res.statusCode}`);
  });
  next();
});

app.use("/api", rutasSesion, rutasXss, rutasPermisos, rutasCsrf, rutasIa);

app.post("/api/reiniciar", (req, res) => {
  reiniciarDatos();
  res.json({ ok: true });
});

// La misma aplicación ya compilada, con una CSP. Se usa con: npm run csp
if (existsSync("dist")) {
  // Content-Security-Policy: le dice al navegador qué puede ejecutar la página.
  const CSP = [
    "default-src 'self'", //   por defecto, solo recursos de este origen
    "script-src 'self'", //    solo los .js de este origen: ni onerror="...", ni
    //                         <script> escrito en el HTML, ni enlaces javascript:
    "connect-src 'self'", //   fetch solo a este origen
    "img-src 'self' data:", // una imagen tampoco puede llevarse datos fuera
    "object-src 'none'",
    "base-uri 'none'",
    "form-action 'self'",
    "frame-ancestors 'none'", // nadie puede meter esta web en un iframe
  ].join("; ");

  app.use((req, res, next) => {
    res.set("Content-Security-Policy", CSP);
    next();
  });
  app.use(express.static("dist"));
}

// Último middleware: el detalle del error se queda en el terminal
app.use((err, req, res, next) => {
  if (res.headersSent) return next(err);
  console.error(err);
  res.status(err.status ?? 500).json({ error: "No se ha podido atender la petición" });
});

app.listen(3100, "localhost", () => {
  console.log("Nuestro servidor:     http://localhost:3100");
  if (existsSync("dist")) {
    console.log("Aplicación con CSP:   http://localhost:3100/ (la última que compilaste)");
  }
});
arrancarAtacante();
