// Caso 4. CSRF: otra web hace una petición con tu sesión.
//
// El navegador añade las cookies de localhost a cualquier petición que vaya a
// localhost, también a las que salen de la web del atacante. El servidor ve una
// sesión correcta y no sabe que Ana no ha pulsado nada en su aplicación.
import { Router } from "express";
import { buscarUsuario } from "./datos.js";
import { exigirSesion } from "./sesion.js";

export const rutasCsrf = Router();

// Los orígenes desde los que se usa la aplicación: desarrollo y compilada
const ORIGENES_PROPIOS = ["http://localhost:5173", "http://localhost:3100"];

function transferir(req, res) {
  const { para, importe } = { ...req.query, ...req.body };
  const destino = buscarUsuario(para);
  const cantidad = Number(importe);
  if (!destino || !Number.isInteger(cantidad) || cantidad <= 0 || cantidad > req.usuario.saldo) {
    return res.status(400).json({ error: "Transferencia no válida" });
  }
  req.usuario.saldo -= cantidad;
  destino.saldo += cantidad;
  res.json({ ok: true, mensaje: `${req.usuario.nombre} ha enviado ${cantidad} € a ${destino.nombre}` });
}

// MAL (1): acepta un formulario de cualquier web. Solo la protege la cookie.
rutasCsrf.post("/mal/transferir", exigirSesion, transferir);

// MAL (2): un GET que cambia datos. SameSite=Lax no ayuda, porque Lax sí envía
// la cookie cuando se pulsa un enlace. Un GET solo debe leer.
rutasCsrf.get("/mal/transferir", exigirSesion, transferir);

// Middleware: solo deja pasar peticiones que salgan de nuestra aplicación.
function exigirMismoOrigen(req, res, next) {
  // El navegador pone estas cabeceras y el JavaScript de una página no puede
  // cambiarlas. Sec-Fetch-Site dice qué relación hay entre quien pide y quien
  // responde: same-origin, same-site, cross-site o none.
  const relacion = req.get("sec-fetch-site");
  if (relacion) {
    if (relacion === "same-origin") return next();
  } else if (ORIGENES_PROPIOS.includes(req.get("origin"))) {
    // Navegadores antiguos, que no envían Sec-Fetch-Site
    return next();
  }
  res.status(403).json({ error: "Petición de otra web" });
}

// BIEN: POST, desde nuestra web y con JSON. Un formulario HTML no puede enviar
// JSON, y con fetch el navegador pregunta antes (preflight).
rutasCsrf.post(
  "/bien/transferir",
  exigirMismoOrigen,
  (req, res, next) =>
    req.is("application/json") ? next() : res.status(415).json({ error: "Solo se admite JSON" }),
  exigirSesion,
  transferir
);
