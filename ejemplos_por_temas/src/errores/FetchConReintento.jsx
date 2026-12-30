import { useState } from "react";
import { pedirLibros } from "./pedirLibros";

// Cada botón provoca una situación distinta. Las respuestas las da
// servidorDePruebas.js, así que se ven en la pestaña Network. En el puerto 5999
// no hay ningún servidor: es como quedarse sin red.
const CASOS = [
  ["Bien", "/pruebas/libros"],
  ["404", "/pruebas/404"],
  ["500", "/pruebas/500"],
  ["Sin red", "http://localhost:5999/libros"],
  ["No es JSON", "/pruebas/no-es-json"],
  ["No es una lista", "/pruebas/sin-lista"],
  ["Falla una vez", "/pruebas/inestable"],
];

export default function FetchConReintento() {
  const [url, setUrl] = useState(null);
  const [libros, setLibros] = useState([]);
  const [error, setError] = useState(null);
  const [cargando, setCargando] = useState(false);

  async function cargar(nuevaUrl) {
    setUrl(nuevaUrl);
    setError(null);
    setLibros([]);
    setCargando(true);
    try {
      setLibros(await pedirLibros(nuevaUrl));
    } catch (err) {
      console.error(err);
      setError("No se han podido cargar los libros.");
    } finally {
      setCargando(false); // se ejecuta siempre, haya ido bien o mal
    }
  }

  return (
    <div style={{ textAlign: "left" }}>
      <h2>Libros</h2>
      {CASOS.map(([nombre, direccion]) => (
        <button
          key={nombre}
          disabled={cargando}
          onClick={() => cargar(direccion)}
        >
          {nombre}
        </button>
      ))}

      {cargando && <p role="status">Cargando...</p>}
      {error && (
        <p role="alert">
          {error} <button onClick={() => cargar(url)}>Reintentar</button>
        </p>
      )}
      <ul>
        {libros.map((l) => (
          <li key={l.id}>{l.titulo}</li>
        ))}
      </ul>
    </div>
  );
}
