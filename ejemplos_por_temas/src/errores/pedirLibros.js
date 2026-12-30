// Pide los libros y solo devuelve algo si es lo que se esperaba.
// En cualquier otro caso lanza una excepción, y quien llama la captura.
export async function pedirLibros(url) {
  // Sin red, fetch lanza la excepción él solo
  const res = await fetch(url);

  // 404, 500... fetch no lanza nada: hay que mirarlo y lanzarlo aquí
  if (!res.ok) {
    throw new Error(`El servidor ha respondido ${res.status}`);
  }

  // Si el cuerpo no es JSON, la excepción la lanza res.json()
  const datos = await res.json();

  // Es JSON, pero puede no ser una lista
  if (!Array.isArray(datos)) {
    throw new Error("Se esperaba una lista de libros");
  }
  return datos;
}
