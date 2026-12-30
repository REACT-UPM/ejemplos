import { useState } from "react";

// SÍNTOMA: pulsa «Nada» y luego «La colmena». El título cambia, pero las notas
// siguen siendo las del primer libro. No hay ningún error en la consola.
//
// Abre React DevTools, pestaña Components, y selecciona Ficha. Pulsa los
// botones y compara lo que dice «props» con lo que dice «state».
const LIBROS = [
  { id: 1, titulo: "Nada", notas: "Premio Nadal de 1944" },
  { id: 2, titulo: "La colmena", notas: "Se publicó antes en Buenos Aires" },
];

function Ficha({ libro }) {
  const [notas, setNotas] = useState(libro.notas);

  return (
    <div>
      <h3>{libro.titulo}</h3>
      <label>
        Notas{" "}
        <input
          size="34"
          value={notas}
          onChange={(e) => setNotas(e.target.value)}
        />
      </label>
    </div>
  );
}

export default function FichaQueNoCambia() {
  const [elegido, setElegido] = useState(null);

  return (
    <div style={{ textAlign: "left" }}>
      <h2>Biblioteca</h2>
      {LIBROS.map((l) => (
        <button key={l.id} onClick={() => setElegido(l)}>
          {l.titulo}
        </button>
      ))}
      {elegido && <Ficha libro={elegido} />}
    </div>
  );
}
