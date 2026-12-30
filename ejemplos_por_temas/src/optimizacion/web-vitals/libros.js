// 5000 libros inventados: bastantes para que pintarlos todos se note
const AUTORES = ["Ana Ruiz", "Luis Gil", "Marta Soto", "Pablo Vega"];

export const LIBROS = Array.from({ length: 5000 }, (_, i) => ({
  id: i + 1,
  titulo: `Libro ${i + 1}`,
  autor: AUTORES[i % AUTORES.length],
}));

export function buscar(texto) {
  const buscado = texto.trim().toLowerCase();
  return LIBROS.filter((l) => `${l.titulo} ${l.autor}`.toLowerCase().includes(buscado));
}
