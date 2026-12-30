import { useEffect, useState } from "react";

// LA PÁGINA. Es la misma en CSR y en SSR: no sabe en cuál está.
//
// Con SSR recibe los libros ya pedidos por el servidor. Con CSR no recibe
// nada y los pide ella, como hemos hecho en todo el curso.
export default function Pagina({ librosIniciales = null }) {
  const [libros, setLibros] = useState(librosIniciales);
  const [guardados, setGuardados] = useState(0);

  // Los efectos no se ejecutan en el servidor: allí solo se pinta una vez
  useEffect(() => {
    if (libros !== null) return; // SSR: ya están
    fetch("/api/libros")
      .then((res) => res.json())
      .then(setLibros);
  }, [libros]);

  return (
    <main>
      <h1>Biblioteca</h1>
      {/* Para ver la hidratación: el botón se ve antes de que funcione */}
      <button onClick={() => setGuardados(guardados + 1)}>Guardados: {guardados}</button>
      {libros === null ? (
        <p role="status">Cargando...</p>
      ) : (
        <ul>
          {libros.map((l) => (
            <li key={l.id}>
              {l.titulo}, de {l.autor}
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
