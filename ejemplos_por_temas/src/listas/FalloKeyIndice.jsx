import { useState } from "react";

// 🔴 y ✅ La misma lista pintada dos veces. Solo cambia la key.
//
// Para ver el fallo:
//   1. Escribe «prestado» junto a «Nada», en las dos listas.
//   2. Pulsa «Añadir al principio».
//
// Con key={index}, «prestado» aparece junto al libro nuevo.
// Con key={libro.id}, sigue junto a «Nada».
//
// ¿Por qué? El texto del campo lo guarda el navegador en ese <input>, no
// React. Para React, key es la identidad de cada fila. Con el índice, la
// primera fila siempre es la 0: conserva su <input> y solo cambia el título.
export default function FalloKeyIndice() {
  const [libros, setLibros] = useState([
    { id: "a1", titulo: "Nada" },
    { id: "b2", titulo: "Niebla" },
    { id: "c3", titulo: "La colmena" },
  ]);

  function añadirAlPrincipio() {
    // El id se crea aquí, una sola vez, y no cuando se pinta
    const nuevo = { id: crypto.randomUUID(), titulo: "Libro nuevo" };
    setLibros((prev) => [nuevo, ...prev]);
  }

  return (
    <div style={{ textAlign: "left" }}>
      <button onClick={añadirAlPrincipio}>Añadir al principio</button>

      <h2>🔴 key={"{index}"}</h2>
      <ul>
        {libros.map((libro, index) => (
          <li key={index}>
            {libro.titulo} <input placeholder="Nota" />
          </li>
        ))}
      </ul>

      <h2>✅ key={"{libro.id}"}</h2>
      <ul>
        {libros.map((libro) => (
          <li key={libro.id}>
            {libro.titulo} <input placeholder="Nota" />
          </li>
        ))}
      </ul>
    </div>
  );
}
