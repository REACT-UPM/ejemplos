// Acceso a datos: aquí se sabe qué URL, qué método y qué formato usa nuestro
// servidor. No hay nada de React: ni hooks, ni estado, ni JSX.
import { pedir } from "./pedir";

export function pedirLibros() {
  return pedir("/api/libros");
}

export function crearLibro(libro) {
  return pedir("/api/libros", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(libro),
  });
}
