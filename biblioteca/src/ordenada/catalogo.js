// Lógica sin React: entra una lista y sale otra. Es lo más fácil de probar.
export function buscarLibros(libros, texto, orden) {
  const buscado = texto.trim().toLowerCase();
  return libros
    .filter((l) => `${l.titulo} ${l.autor ?? ""}`.toLowerCase().includes(buscado))
    .sort((a, b) =>
      orden === "anio" ? a.anio - b.anio : a.titulo.localeCompare(b.titulo, "es")
    );
}

// Hay obras sin autor. Qué se escribe en ese caso se decide solo aquí.
export function autorDe(libro) {
  return libro.autor ?? "Anónimo";
}
