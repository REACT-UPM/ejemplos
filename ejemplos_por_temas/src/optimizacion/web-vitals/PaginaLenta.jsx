import { useEffect, useState } from "react";
import estanteria from "./estanteria-original.jpg"; // 4000 px de ancho
import { buscar } from "./libros";

// ⚠️ EJEMPLO INTENCIONADAMENTE LENTO ⚠️
// Funciona, y en un ordenador rápido casi no se nota. Tiene un problema para
// cada una de las tres medidas de Web Vitals. PaginaRapida.jsx los corrige.
//
// Para medirla: npm run build, npm run preview y Lighthouse en una ventana de
// incógnito. Con npm run dev los números no valen.
export default function PaginaLenta() {
  const [datos, setDatos] = useState(null);
  const [aviso, setAviso] = useState(false);
  const [texto, setTexto] = useState("");

  useEffect(() => {
    fetch("/pruebas/libros").then((res) => res.json()).then(setDatos);
    const id = setTimeout(() => setAviso(true), 1500);
    return () => clearTimeout(id);
  }, []);

  // LCP: hasta que no llega una petición no se pinta nada, ni siquiera la
  // imagen, que no depende de ella
  if (!datos) return <p>Cargando...</p>;

  const encontrados = buscar(texto);

  return (
    <main style={{ maxWidth: 1000, margin: "0 auto" }}>
      {/* CLS: aparece encima de todo y empuja la página hacia abajo */}
      {aviso && (
        <p style={{ background: "#fde68a", color: "#222", padding: 24 }}>Esta semana, envío gratis</p>
      )}
      <h1>Feria del libro</h1>

      {/* LCP: es enorme y, con loading="lazy", se pide lo último.
          CLS: sin width ni height, el navegador no sabe qué hueco dejar */}
      <img src={estanteria} alt="Estantería con libros" loading="lazy" style={{ width: "100%" }} />
      <p>Más de cinco mil títulos hasta el domingo.</p>

      <label>
        Buscar <input value={texto} onChange={(e) => setTexto(e.target.value)} />
      </label>
      {/* INP: con cada letra se vuelven a pintar miles de filas */}
      <ul>
        {encontrados.map((l) => (
          <li key={l.id}>
            {l.titulo}, <i>{l.autor}</i>
          </li>
        ))}
      </ul>
    </main>
  );
}
