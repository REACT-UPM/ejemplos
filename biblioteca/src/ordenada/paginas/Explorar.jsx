import { useSearchParams } from "react-router";
import Button from "react-bootstrap/Button";
import Form from "react-bootstrap/Form";
import EstadoCarga from "../componentes/EstadoCarga";
import ListaLibros from "../componentes/ListaLibros";
import { useBusquedaOpenLibrary } from "../hooks/useBusquedaOpenLibrary";

// Busca en Open Library. Mismas piezas que el catálogo con otra fuente de datos.
export default function Explorar() {
  const [params, setParams] = useSearchParams();
  const texto = params.get("q") ?? "";
  const consulta = useBusquedaOpenLibrary(texto);

  function buscar(e) {
    e.preventDefault();
    setParams({ q: new FormData(e.currentTarget).get("q").trim() });
  }

  return (
    <>
      <title>Explorar | Biblioteca</title>
      <h1>Explorar Open Library</h1>
      {/* key: si cambia la URL (Atrás, un enlace), el campo se vuelve a crear */}
      <Form key={texto} onSubmit={buscar} className="d-flex gap-2 align-items-end mb-4">
        <Form.Group controlId="explorar" className="flex-grow-1">
          <Form.Label>Título, autor o tema</Form.Label>
          <Form.Control name="q" type="search" required defaultValue={texto} />
        </Form.Group>
        <Button type="submit">Buscar</Button>
      </Form>
      {texto !== "" && (
        <EstadoCarga consulta={consulta}>
          {(libros) => (
            <ListaLibros libros={libros} mensajeVacio="Open Library no tiene nada con ese texto." />
          )}
        </EstadoCarga>
      )}
    </>
  );
}
