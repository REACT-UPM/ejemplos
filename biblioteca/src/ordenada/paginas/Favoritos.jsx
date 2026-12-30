import EstadoCarga from "../componentes/EstadoCarga";
import ListaLibros from "../componentes/ListaLibros";
import BotonFavorito from "../favoritos/BotonFavorito";
import { useFavoritos } from "../favoritos/FavoritosContext";
import { useLibros } from "../hooks/useLibros";

export default function Favoritos() {
  const consulta = useLibros();
  const { ids } = useFavoritos();

  return (
    <>
      <title>Favoritos | Biblioteca</title>
      <h1>Favoritos</h1>
      <EstadoCarga consulta={consulta}>
        {(libros) => (
          <ListaLibros
            // Se calcula: no hay otro estado con los libros favoritos
            libros={libros.filter((libro) => ids.includes(libro.id))}
            mensajeVacio="Todavía no tienes favoritos."
            acciones={(libro) => <BotonFavorito libro={libro} />}
          />
        )}
      </EstadoCarga>
    </>
  );
}
