import { useEffect, useState } from "react";
import { pedir } from "../../pedir.js";
import ComentarioInseguro from "./ComentarioInseguro.jsx";
import ComentarioTexto from "./ComentarioTexto.jsx";
import ComentarioLimpio from "./ComentarioLimpio.jsx";
import EnlaceInseguro from "./EnlaceInseguro.jsx";
import EnlaceSeguro from "./EnlaceSeguro.jsx";

// CASO 1. XSS guardado
//
// QUÉ HACE EL ATACANTE: publica un comentario normal y corriente, con código
// dentro. No necesita entrar en el servidor ni saber ninguna contraseña.
//
// POR QUÉ FUNCIONA: el comentario se guarda y se enseña a todos. Si se pinta
// como HTML, su código se ejecuta en el navegador de cada persona que lo lee,
// con la sesión de esa persona.
//
// QUÉ LO CORRIGE: pintarlo como texto. Y si hace falta HTML, limpiarlo antes.
//
// Los comentarios están en servidor/1-xss.js. Son los mismos para las tres
// versiones: solo cambia cómo se pintan.
const VERSIONES = [
  { nombre: "MAL: HTML sin limpiar", Comentario: ComentarioInseguro, Enlace: EnlaceInseguro },
  { nombre: "BIEN: como texto", Comentario: ComentarioTexto, Enlace: EnlaceSeguro },
  { nombre: "BIEN: HTML limpio", Comentario: ComentarioLimpio, Enlace: EnlaceSeguro },
];

export default function Xss() {
  const [comentarios, setComentarios] = useState([]);
  const [version, setVersion] = useState(null);

  useEffect(() => {
    pedir("/api/comentarios").then((r) => r.ok && setComentarios(r.datos));
  }, []);

  const { Comentario, Enlace } = version ?? {};

  return (
    <>
      <p>Elige cómo se pintan los comentarios y pulsa «Su web» en el de Malo.</p>
      {VERSIONES.map((v) => (
        <button key={v.nombre} onClick={() => setVersion(v)}>
          {v.nombre}
        </button>
      ))}

      {version && (
        <section className={version.nombre.startsWith("MAL") ? "mal" : "bien"}>
          <h2>{version.nombre}</h2>
          {/* La key hace que React los pinte de nuevo al cambiar de versión */}
          <ul key={version.nombre}>
            {comentarios.map((c) => (
              <li key={c.id}>
                <strong>{c.autor}</strong> <Enlace url={c.web} />
                <Comentario texto={c.texto} />
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  );
}
