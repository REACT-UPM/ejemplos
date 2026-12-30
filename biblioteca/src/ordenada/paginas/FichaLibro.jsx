import { Link, useParams } from "react-router";
import EstadoCarga from "../componentes/EstadoCarga";
import BotonFavorito from "../favoritos/BotonFavorito";
import { autorDe } from "../catalogo";
import { useLibros } from "../hooks/useLibros";
import NoEncontrada from "./NoEncontrada";

export default function FichaLibro() {
  // Qué libro es lo dice la URL, no un estado
  const { id } = useParams();
  const consulta = useLibros();

  return (
    <EstadoCarga consulta={consulta}>
      {(libros) => {
        const libro = libros.find((l) => l.id === Number(id));
        // La ruta existe, pero el libro no: también es un 404
        if (!libro) return <NoEncontrada />;

        return (
          <article>
            <title>{`${libro.titulo} | Biblioteca`}</title>
            <h1>{libro.titulo}</h1>
            <p>Autor: {autorDe(libro)}</p>
            <p>Año: {libro.anio}</p>
            <BotonFavorito libro={libro} />
            <p className="mt-4">
              <Link to="/">Volver al catálogo</Link>
            </p>
          </article>
        );
      }}
    </EstadoCarga>
  );
}
