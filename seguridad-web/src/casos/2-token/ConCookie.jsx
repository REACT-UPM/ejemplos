import { useState } from "react";
import { pedir } from "../../pedir.js";
import ComentariosConXss from "./ComentariosConXss.jsx";

// BIEN. El token no pasa por nuestro código: lo pone el servidor en una cookie
// HttpOnly y lo envía el navegador. Aquí no hay nada que guardar ni que añadir.
export default function ConCookie() {
  const [yo, setYo] = useState(null);

  async function entrar() {
    localStorage.removeItem("token"); // por si se probó antes la otra versión
    const { ok } = await pedir("/api/login", {
      method: "POST",
      json: { usuario: "ana", guardar: "cookie" },
    });
    if (!ok) return;

    // La petición no lleva ninguna cabecera nuestra. Es el mismo origen, así
    // que fetch envía la cookie. A otro origen haría falta credentials: "include".
    const respuesta = await pedir("/api/yo");
    if (respuesta.ok) setYo(respuesta.datos);
  }

  return (
    <section className="bien">
      <h2>BIEN: cookie HttpOnly</h2>
      <button onClick={entrar}>Entrar como Ana</button>
      {yo && (
        <>
          <p>Hola, {yo.nombre}. Tienes {yo.saldo} €.</p>
          <ComentariosConXss />
        </>
      )}
    </section>
  );
}
