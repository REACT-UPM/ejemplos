import { useState } from "react";

// Falla a propósito. Hay un try/catch, así que parece que los errores están
// tratados. Con un 404, la página se queda en blanco.
//
// fetch solo lanza una excepción si no hay respuesta. Un 404 es una respuesta:
// el código sigue, guarda { error: "No encontrado" } en libros y el fallo
// aparece después, al pintar, lejos de donde está la causa.
export default function FetchSinComprobarRoto() {
  const [libros, setLibros] = useState([]);
  const [error, setError] = useState(null);

  async function cargar(url) {
    setError(null);
    try {
      const res = await fetch(url);
      setLibros(await res.json());
    } catch (err) {
      console.error(err);
      setError("No se han podido cargar los libros.");
    }
  }

  return (
    <div style={{ textAlign: "left" }}>
      <h2>Sin mirar res.ok</h2>
      <button onClick={() => cargar("/pruebas/libros")}>Bien</button>{" "}
      <button onClick={() => cargar("/pruebas/404")}>404</button>
      {error && <p role="alert">{error}</p>}
      <ul>
        {libros.map((l) => (
          <li key={l.id}>{l.titulo}</li>
        ))}
      </ul>
    </div>
  );
}
