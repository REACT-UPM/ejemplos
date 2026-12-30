// Acceso a datos de Open Library, que es de otros y tiene su propio formato.
// https://openlibrary.org/dev/docs/api/search
import { pedir } from "./pedir";

const CAMPOS = "key,title,author_name,first_publish_year";

export async function buscarEnOpenLibrary(texto) {
  const q = encodeURIComponent(texto);
  const datos = await pedir(
    `https://openlibrary.org/search.json?q=${q}&fields=${CAMPOS}&limit=12`
  );
  return datos.docs.map(aLibro);
}

// Traduce un libro de Open Library a los nuestros. El resto de la aplicación
// no sabe que existen title ni author_name: si cambian, solo se toca esto.
function aLibro(doc) {
  return {
    id: doc.key,
    titulo: doc.title,
    autor: doc.author_name?.join(", "), // puede no venir
    anio: doc.first_publish_year,
  };
}
