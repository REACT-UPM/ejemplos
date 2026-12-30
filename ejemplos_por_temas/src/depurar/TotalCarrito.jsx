import { useState } from "react";

// SÍNTOMA: al empezar, el total de unidades es 4 y está bien. Pon un 3 en las
// unidades de «La colmena»: debería salir 5 y sale otra cosa. No hay ningún
// error en la consola.
//
// Usa console.table(lineas) o un punto de ruptura dentro de calcularTotales.
// Fíjate en el tipo de cada dato, no solo en su valor.
const INICIAL = [
  { id: 1, titulo: "Nada", precio: 12, unidades: 1 },
  { id: 2, titulo: "La colmena", precio: 10, unidades: 2 },
  { id: 3, titulo: "El Jarama", precio: 15, unidades: 1 },
];

function calcularTotales(lineas) {
  let unidades = 0;
  let importe = 0;
  for (const linea of lineas) {
    unidades = unidades + linea.unidades;
    importe = importe + linea.unidades * linea.precio;
  }
  return { unidades, importe };
}

export default function TotalCarrito() {
  const [lineas, setLineas] = useState(INICIAL);
  const { unidades, importe } = calcularTotales(lineas);

  function cambiarUnidades(id, valor) {
    setLineas((prev) =>
      prev.map((l) => (l.id === id ? { ...l, unidades: valor } : l))
    );
  }

  return (
    <div style={{ textAlign: "left" }}>
      <h2>Carrito</h2>
      {lineas.map((l) => (
        <p key={l.id}>
          <label>
            {l.titulo} ({l.precio} €){" "}
            <input
              type="number"
              min="0"
              value={l.unidades}
              onChange={(e) => cambiarUnidades(l.id, e.target.value)}
            />
          </label>
        </p>
      ))}
      <p>
        Unidades: <strong>{unidades}</strong>. Importe:{" "}
        <strong>{importe} €</strong>
      </p>
    </div>
  );
}
