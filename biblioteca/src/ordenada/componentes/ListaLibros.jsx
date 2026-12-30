import Alert from "react-bootstrap/Alert";
import TarjetaLibro from "./TarjetaLibro";

// No sabe de dónde vienen los libros: por eso vale para tres páginas.
// acciones es una función que dice qué va al pie de cada tarjeta.
export default function ListaLibros({ libros, mensajeVacio, acciones }) {
  if (libros.length === 0) {
    return <Alert variant="info">{mensajeVacio}</Alert>;
  }

  return (
    <ul className="lista-libros">
      {libros.map((libro) => (
        <li key={libro.id}>
          <TarjetaLibro libro={libro}>{acciones?.(libro)}</TarjetaLibro>
        </li>
      ))}
    </ul>
  );
}
