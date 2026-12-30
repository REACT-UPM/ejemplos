import { useState } from "react";
import { pedir } from "../../pedir.js";

// El fallo del caso 1, a propósito y en las dos versiones: aquí se compara qué
// consigue el atacante cuando el XSS ya existe.
export default function ComentariosConXss() {
  const [comentario, setComentario] = useState(null);
  const [vez, setVez] = useState(0);

  async function cargar() {
    const { ok, datos } = await pedir("/api/comentario-ladron");
    if (ok) setComentario(datos);
    setVez((v) => v + 1); // para que el ataque se repita en cada clic
  }

  return (
    <>
      <button onClick={cargar}>Ver los comentarios</button>
      {comentario && (
        <p>
          <strong>{comentario.autor}</strong>:{" "}
          <span key={vez} dangerouslySetInnerHTML={{ __html: comentario.texto }} />
        </p>
      )}
    </>
  );
}
