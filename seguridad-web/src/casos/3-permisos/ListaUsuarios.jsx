import { useState } from "react";
import { pedir } from "../../pedir.js";

// `api` es "mal" o "bien": a qué rutas del servidor llama.
export default function ListaUsuarios({ api, yo }) {
  const [respuesta, setRespuesta] = useState(null);
  const [usuarios, setUsuarios] = useState([]);

  async function cargar() {
    const r = await pedir(`/api/${api}/usuarios`);
    setRespuesta(r);
    if (r.ok) setUsuarios(r.datos);
  }

  async function borrar(id) {
    setRespuesta(await pedir(`/api/${api}/usuarios/${id}`, { method: "DELETE" }));
  }

  return (
    <section className={api}>
      <h2>{api === "mal" ? "MAL: solo se oculta el botón" : "BIEN: decide el servidor"}</h2>
      <button onClick={cargar}>Cargar los usuarios</button>
      <ul>
        {usuarios.map((u) => (
          <li key={u.id}>
            {u.nombre}{" "}
            {/* Esto es interfaz: decide qué se enseña, no qué se puede hacer.
                Con React DevTools, cualquiera cambia yo.rol y ve el botón. */}
            {yo.rol === "admin" && <button onClick={() => borrar(u.id)}>Borrar</button>}
          </li>
        ))}
      </ul>

      {/* Hace lo mismo que escribir esto en la consola del navegador:
          fetch("/api/mal/usuarios/eva", { method: "DELETE" }) */}
      <button onClick={() => borrar("eva")}>Borrar a Eva sin el botón</button>

      {/* Lo que llega de verdad, y no solo lo que se pinta */}
      {respuesta && (
        <>
          <p>El servidor contesta {respuesta.estado}:</p>
          <pre>{JSON.stringify(respuesta.datos, null, 1)}</pre>
        </>
      )}
    </section>
  );
}
