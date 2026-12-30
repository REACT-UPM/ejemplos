import { useState } from "react";

const LIBROS = [
  { id: "a1", titulo: "Nada", año: 1945 },
  { id: "b2", titulo: "Niebla", año: 1914 },
  { id: "c3", titulo: "La colmena", año: 1951 },
  { id: "d4", titulo: "El camino", año: 1950 },
];

export default function FiltrarYOrdenar() {
  const [libros, setLibros] = useState(LIBROS);
  const [busqueda, setBusqueda] = useState("");
  const [porAño, setPorAño] = useState(false);

  // ✅ La lista que se ve no es estado: se calcula en cada render a partir de
  // los tres datos que sí lo son. Por eso nunca se queda anticuada.
  //
  // 🔴 Lo que no hay que hacer:
  //   const [visibles, setVisibles] = useState(libros);
  // Obliga a actualizarla a mano cada vez que cambia algo. Si se olvida en un
  // sitio, por ejemplo al añadir un libro, la pantalla enseña datos viejos.
  const visibles = libros
    .filter((l) => l.titulo.toLowerCase().includes(busqueda.toLowerCase()))
    .toSorted((a, b) =>
      porAño ? a.año - b.año : a.titulo.localeCompare(b.titulo)
    );

  function añadir() {
    const nuevo = { id: crypto.randomUUID(), titulo: "Nubosidad variable", año: 1992 };
    setLibros((prev) => [...prev, nuevo]);
  }

  return (
    <div style={{ textAlign: "left" }}>
      <h2>Libros</h2>
      <input
        value={busqueda}
        onChange={(e) => setBusqueda(e.target.value)}
        placeholder="Buscar por título"
      />{" "}
      <button onClick={() => setPorAño(!porAño)}>
        Ordenar por {porAño ? "título" : "año"}
      </button>{" "}
      <button onClick={añadir}>Añadir un libro</button>

      {/* Lista vacía. Con «visibles.length && ...» se pintaría un 0 */}
      {visibles.length > 0 ? (
        <ul>
          {visibles.map((l) => (
            <li key={l.id}>
              {l.titulo} ({l.año})
            </li>
          ))}
        </ul>
      ) : (
        <p>No hay resultados para «{busqueda}»</p>
      )}
      <p>
        {visibles.length} de {libros.length}
      </p>
    </div>
  );
}
