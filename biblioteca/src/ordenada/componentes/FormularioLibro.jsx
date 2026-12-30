import Alert from "react-bootstrap/Alert";
import Button from "react-bootstrap/Button";
import Form from "react-bootstrap/Form";

// Recoge los datos y los entrega. Qué se hace con ellos lo decide la página.
export default function FormularioLibro({ onGuardar, guardando, error }) {
  // onSubmit y no action: con action, React vacía el formulario al terminar
  // y, si el servidor falla, se perdería lo escrito
  function enviar(e) {
    e.preventDefault();
    const datos = new FormData(e.currentTarget);
    onGuardar({
      titulo: datos.get("titulo").trim(),
      autor: datos.get("autor").trim() || undefined, // vacío: que no exista
      anio: Number(datos.get("anio")),
    });
  }

  return (
    <Form onSubmit={enviar}>
      <Form.Group controlId="titulo" className="mb-3">
        <Form.Label>Título</Form.Label>
        <Form.Control name="titulo" required pattern=".*\S.*" title="Escribe un título" />
      </Form.Group>
      <Form.Group controlId="autor" className="mb-3">
        <Form.Label>Autor (opcional)</Form.Label>
        <Form.Control name="autor" />
      </Form.Group>
      <Form.Group controlId="anio" className="mb-3">
        <Form.Label>Año</Form.Label>
        <Form.Control name="anio" type="number" required />
      </Form.Group>
      {error && <Alert variant="danger">No se ha guardado. Vuelve a intentarlo.</Alert>}
      <Button type="submit" disabled={guardando}>
        {guardando ? "Guardando..." : "Guardar"}
      </Button>
    </Form>
  );
}
