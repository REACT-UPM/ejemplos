import { useState } from "react";

// SÍNTOMA: al pulsar «Ver el catálogo», la página se queda en blanco.
//
// Abre la consola antes de pulsar y busca en el mensaje rojo:
//   1. Qué ha pasado.
//   2. En qué línea de este fichero.
//   3. Qué componente la contiene.
// Después, averigua qué dato lo provoca.
const LIBROS = [
  { id: 1, titulo: "Nada", autor: { nombre: "Carmen Laforet" } },
  { id: 2, titulo: "La colmena", autor: { nombre: "Camilo José Cela" } },
  { id: 3, titulo: "Lazarillo de Tormes" },
  { id: 4, titulo: "El Jarama", autor: { nombre: "Rafael Sánchez Ferlosio" } },
];

function FichaLibro({ libro }) {
  return (
    <li>
      {libro.titulo}, de {libro.autor.nombre}
    </li>
  );
}

function ListaLibros({ libros }) {
  return (
    <ul>
      {libros.map((l) => (
        <FichaLibro key={l.id} libro={l} />
      ))}
    </ul>
  );
}

export default function LeerTraza() {
  const [visible, setVisible] = useState(false);

  return (
    <div style={{ textAlign: "left" }}>
      <h2>Catálogo</h2>
      {visible ? (
        <ListaLibros libros={LIBROS} />
      ) : (
        <button onClick={() => setVisible(true)}>Ver el catálogo</button>
      )}
    </div>
  );
}
