import Alert from "react-bootstrap/Alert";
import Button from "react-bootstrap/Button";
import Spinner from "react-bootstrap/Spinner";

// Los tres estados de una consulta, resueltos una vez para todas las páginas.
// children es una función: solo se llama cuando ya hay datos.
export default function EstadoCarga({ consulta, children }) {
  if (consulta.isPending) {
    return (
      <Spinner role="status">
        <span className="visually-hidden">Cargando</span>
      </Spinner>
    );
  }
  if (consulta.isError) {
    return (
      <Alert variant="danger">
        No se han podido cargar los libros.{" "}
        <Button size="sm" variant="outline-danger" onClick={() => consulta.refetch()}>
          Reintentar
        </Button>
      </Alert>
    );
  }
  return children(consulta.data);
}
