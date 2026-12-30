import { Link, useSearchParams } from "react-router";
import Buscador from "../componentes/Buscador";
import EstadoCarga from "../componentes/EstadoCarga";
import ListaLibros from "../componentes/ListaLibros";
import BotonFavorito from "../favoritos/BotonFavorito";
import { useLibros } from "../hooks/useLibros";
import { buscarLibros } from "../catalogo";

export default function Catalogo() {
  const consulta = useLibros();

  // La búsqueda vive en la URL: se puede compartir y sobrevive a la recarga
  const [params, setParams] = useSearchParams();
  const texto = params.get("q") ?? "";
  const orden = params.get("orden") ?? "titulo";

  function cambiar(nombre, valor) {
    const nuevos = new URLSearchParams(params);
    if (valor) nuevos.set(nombre, valor);
    else nuevos.delete(nombre);
    setParams(nuevos, { replace: true });
  }

  return (
    <>
      <title>Catálogo | Biblioteca</title>
      <h1>Catálogo</h1>
      <Buscador
        texto={texto}
        onTexto={(valor) => cambiar("q", valor)}
        orden={orden}
        onOrden={(valor) => cambiar("orden", valor)}
      />
      <EstadoCarga consulta={consulta}>
        {(libros) => (
          <ListaLibros
            libros={buscarLibros(libros, texto, orden)}
            mensajeVacio="Ningún libro coincide con la búsqueda."
            acciones={(libro) => (
              <>
                <BotonFavorito libro={libro} />{" "}
                <Link to={`/libros/${libro.id}`} aria-label={`Ver ${libro.titulo}`}>
                  Ver
                </Link>
              </>
            )}
          />
        )}
      </EstadoCarga>
    </>
  );
}
