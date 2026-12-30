// Caso 3. Autorizar: qué puedes hacer.
//
// Cada ruta está dos veces. Las de /mal se fían de que la pantalla ya ha
// ocultado el botón. Las de /bien lo comprueban ellas.
import { Router } from "express";
import { borrarUsuario, buscarUsuario, usuarios } from "./datos.js";
import { exigirSesion } from "./sesion.js";

export const rutasPermisos = Router();

// Middleware: comprueba el rol con los datos del servidor. Va detrás de
// exigirSesion, que es quien rellena req.usuario.
function exigirRol(rol) {
  return (req, res, next) => {
    // 401 es «no sé quién eres». 403 es «sé quién eres y no puedes».
    if (req.usuario.rol !== rol) {
      return res.status(403).json({ error: "No tienes permiso" });
    }
    next();
  };
}

// MAL: hay sesión, pero nadie mira si es de un administrador.
// Con la aplicación parece que funciona, porque Ana no ve el botón.
rutasPermisos.delete("/mal/usuarios/:id", exigirSesion, (req, res) => {
  borrarUsuario(req.params.id);
  res.json({ ok: true, mensaje: `Borrado: ${req.params.id}` });
});

// BIEN: la comprobación está en el único sitio que Ana no controla.
rutasPermisos.delete("/bien/usuarios/:id", exigirSesion, exigirRol("admin"), (req, res) => {
  if (!buscarUsuario(req.params.id)) return res.status(404).json({ error: "No existe" });
  borrarUsuario(req.params.id);
  res.json({ ok: true, mensaje: `Borrado: ${req.params.id}` });
});

// MAL: baja el objeto entero. En pantalla solo sale el nombre, pero el DNI y el
// sueldo de todos se leen en la pestaña Network.
rutasPermisos.get("/mal/usuarios", exigirSesion, (req, res) => res.json(usuarios));

// BIEN: solo los campos que se van a pintar.
rutasPermisos.get("/bien/usuarios", exigirSesion, (req, res) =>
  res.json(usuarios.map(({ id, nombre }) => ({ id, nombre })))
);
