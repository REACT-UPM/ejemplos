// Casos 2, 3 y 4. La sesión: quién eres.
//
// El login está simplificado: se entra sin contraseña, porque aquí interesa lo
// que pasa DESPUÉS de entrar. Cómo se guarda y se comprueba una contraseña está
// en ../seguridad-servidor (npm run contrasenas).
import { randomBytes } from "node:crypto";
import { Router } from "express";
import jwt from "jsonwebtoken";
import { buscarUsuario } from "./datos.js";

// La clave con la que se firman los tokens. En un proyecto real viene del .env
// del servidor. Aquí se inventa una al arrancar, para no dejar ninguna escrita
// en el repositorio. Efecto: al reiniciar el servidor, las sesiones ya no valen.
const CLAVE_JWT = process.env.CLAVE_JWT ?? randomBytes(32).toString("hex");
const QUINCE_MINUTOS = 15 * 60;

export const rutasSesion = Router();

rutasSesion.post("/login", (req, res) => {
  const { usuario: id, guardar, sameSite } = req.body ?? {};
  const usuario = buscarUsuario(id);
  if (!usuario) return res.status(401).json({ error: "Usuario desconocido" });

  // En el token va lo mínimo: quién es. Se puede leer sin la clave.
  const token = jwt.sign({ sub: usuario.id }, CLAVE_JWT, { expiresIn: QUINCE_MINUTOS });

  // MAL: el token viaja en el JSON y el cliente lo guarda en localStorage.
  // Cualquier JavaScript de la página podrá leerlo.
  if (guardar === "localStorage") return res.json({ token });

  // BIEN: el token va en una cookie que pone el servidor.
  res.cookie("sesion", token, {
    httpOnly: true, //  el JavaScript de la página no puede leerla
    secure: true, //    solo viaja por HTTPS (los navegadores hacen excepción con localhost)
    maxAge: QUINCE_MINUTOS * 1000,
    // "lax": no se envía en los POST que salen de otra web. Es lo recomendable.
    // "none" se usa en el caso 4 para enseñar qué pasa sin esa protección.
    sameSite: sameSite === "none" ? "none" : "lax",
  });
  res.json({ ok: true });
});

rutasSesion.post("/logout", (req, res) => {
  // La cookie es HttpOnly, así que solo el servidor puede borrarla
  res.clearCookie("sesion", { httpOnly: true, secure: true });
  res.json({ ok: true });
});

// Middleware: sin una sesión válida no se pasa.
export function exigirSesion(req, res, next) {
  // Se admiten las dos formas para poder compararlas: la cabecera que pone
  // nuestro código (token en localStorage) o la cookie que pone el navegador.
  const cabecera = req.get("authorization")?.replace("Bearer ", "");
  const token = cabecera ?? req.cookies.sesion;
  if (!token) return res.status(401).json({ error: "Inicia sesión" });

  try {
    // verify comprueba la firma y la caducidad. decode solo leería el contenido.
    const datos = jwt.verify(token, CLAVE_JWT, { algorithms: ["HS256"] });

    // El rol y el saldo se buscan en nuestros datos, no en lo que manda el cliente
    req.usuario = buscarUsuario(datos.sub);
  } catch {
    return res.status(401).json({ error: "Sesión no válida o caducada" });
  }
  if (!req.usuario) return res.status(401).json({ error: "Ese usuario ya no existe" });
  next();
}

rutasSesion.get("/yo", exigirSesion, (req, res) => {
  // Solo los campos que se pintan. Nada de res.json(req.usuario)
  const { id, nombre, rol, saldo } = req.usuario;
  res.json({ id, nombre, rol, saldo });
});
