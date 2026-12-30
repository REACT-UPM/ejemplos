import { useEffect, useState } from "react";
import estanteria from "./estanteria.webp"; // 1200 px de ancho y formato WebP
import { buscar } from "./libros";

const CUANTOS = 50;

// La misma página que PaginaLenta.jsx con los tres problemas corregidos.
// No hay ninguna librería ni ninguna memoización: solo se ha quitado trabajo.
export default function PaginaRapida() {
  const [aviso, setAviso] = useState(false);
  const [texto, setTexto] = useState("");

  // LCP: la imagen y el título ya no esperan a ninguna petición. Lo que sí
  // depende de una se pinta aparte, con su propio «Cargando».
  useEffect(() => {
    const id = setTimeout(() => setAviso(true), 1500);
    return () => clearTimeout(id);
  }, []);

  const encontrados = buscar(texto);

  return (
    <main style={{ maxWidth: 1000, margin: "0 auto" }}>
      {/* CLS: el hueco está reservado desde el principio, con aviso o sin él */}
      <div style={{ minHeight: 72 }}>
        {aviso && (
          <p style={{ background: "#fde68a", color: "#222", padding: 24, margin: 0 }}>
            Esta semana, envío gratis
          </p>
        )}
      </div>
      <h1>Feria del libro</h1>

      {/* LCP: pesa mucho menos y se pide la primera.
          CLS: con width y height se reserva el hueco antes de descargarla */}
      <img
        src={estanteria}
        alt="Estantería con libros"
        width="1200"
        height="600"
        fetchPriority="high"
        style={{ width: "100%", height: "auto" }}
      />
      <p>Más de cinco mil títulos hasta el domingo.</p>

      <label>
        Buscar <input value={texto} onChange={(e) => setTexto(e.target.value)} />
      </label>
      {/* INP: se busca en todos, pero solo se pintan los primeros */}
      <p>
        Se ven {Math.min(CUANTOS, encontrados.length)} de {encontrados.length}
      </p>
      <ul>
        {encontrados.slice(0, CUANTOS).map((l) => (
          <li key={l.id}>
            {l.titulo}, <i>{l.autor}</i>
          </li>
        ))}
      </ul>
    </main>
  );
}
