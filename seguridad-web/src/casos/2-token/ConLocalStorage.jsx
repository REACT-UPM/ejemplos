import { useState } from "react";
import { pedir } from "../../pedir.js";
import ComentariosConXss from "./ComentariosConXss.jsx";

// MAL. El servidor devuelve el token en el JSON y lo guardamos nosotros.
export default function ConLocalStorage() {
  const [yo, setYo] = useState(null);

  async function entrar() {
    await pedir("/api/logout", { method: "POST" }); // por si había una cookie
    const { ok, datos } = await pedir("/api/login", {
      method: "POST",
      json: { usuario: "ana", guardar: "localStorage" },
    });
    if (!ok) return;

    // Desde aquí, cualquier JavaScript de la página puede leerlo
    localStorage.setItem("token", datos.token);

    // Y en cada petición hay que añadirlo a mano
    const respuesta = await pedir("/api/yo", {
      headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
    });
    if (respuesta.ok) setYo(respuesta.datos);
  }

  return (
    <section className="mal">
      <h2>MAL: localStorage</h2>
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
