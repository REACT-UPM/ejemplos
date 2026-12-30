import { useState } from "react";
import { pedir } from "../../pedir.js";

// MAL. «Lo ha escrito la IA, así que es de fiar». Pero la IA ha leído un texto
// de Malo, y lo que responde puede venir de él.
export default function ResumenInseguro() {
  const [resumen, setResumen] = useState("");

  async function cargar() {
    const { ok, datos } = await pedir("/api/mal/resumen");
    if (ok) setResumen(datos.resumen);
  }

  return (
    <section className="mal">
      <h2>MAL: se pinta como HTML</h2>
      <button onClick={cargar}>Resumir con IA</button>
      <p dangerouslySetInnerHTML={{ __html: resumen }} />
    </section>
  );
}
