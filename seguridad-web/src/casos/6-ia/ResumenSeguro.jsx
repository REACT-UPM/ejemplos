import { useState } from "react";
import { pedir } from "../../pedir.js";

// BIEN. Se pinta como texto y se dice de dónde sale. Si la respuesta fuera
// Markdown, valdría react-markdown, que por defecto no inserta HTML, o DOMPurify
// después de convertirla.
export default function ResumenSeguro() {
  const [respuesta, setRespuesta] = useState(null);

  async function cargar() {
    setRespuesta(await pedir("/api/bien/resumen"));
  }

  return (
    <section className="bien">
      <h2>BIEN: se pinta como texto</h2>
      <button onClick={cargar}>Resumir con IA</button>
      {respuesta && !respuesta.ok && <p role="alert">{respuesta.datos.error}</p>}
      {respuesta?.ok && (
        <>
          <p>
            Nota media: {respuesta.datos.media.toFixed(1)} de 5, con{" "}
            {respuesta.datos.total} reseñas
          </p>
          <p>{respuesta.datos.resumen}</p>
          <p>
            <small>Resumen hecho con IA. Puede tener errores.</small>
          </p>
        </>
      )}
    </section>
  );
}
