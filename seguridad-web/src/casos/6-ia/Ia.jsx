import { useEffect, useState } from "react";
import { pedir } from "../../pedir.js";
import ResumenInseguro from "./ResumenInseguro.jsx";
import ResumenSeguro from "./ResumenSeguro.jsx";

// CASO 6. La respuesta de una IA
//
// QUÉ HACE EL ATACANTE: escribe una reseña con una orden para la IA. No habla
// con ella: sabe que alguien le pedirá que resuma las reseñas.
//
// POR QUÉ FUNCIONA: un modelo no distingue con seguridad las instrucciones de
// los datos. Y si la aplicación pinta la respuesta como HTML, lo que haya
// conseguido que diga se ejecuta en el navegador de todos.
//
// QUÉ LO CORRIGE: tratar la respuesta como un dato escrito por un desconocido.
// Lo que no se arregla del todo es que el resumen sea mentira. Por eso se enseña
// al lado la nota media, que calcula el servidor, y no se deja que la IA decida
// nada importante sin una persona.
//
// La IA es simulada: está en servidor/6-ia.js.
export default function Ia() {
  const [resenas, setResenas] = useState([]);

  useEffect(() => {
    pedir("/api/resenas").then((r) => r.ok && setResenas(r.datos));
  }, []);

  return (
    <>
      <h2>Reseñas</h2>
      <ul>
        {resenas.map((r) => (
          <li key={r.id}>
            <strong>{r.autor}</strong>, {r.nota} de 5: {r.texto}
          </li>
        ))}
      </ul>
      <div className="columnas">
        <ResumenInseguro />
        <ResumenSeguro />
      </div>
    </>
  );
}
