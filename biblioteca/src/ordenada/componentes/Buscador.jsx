import Form from "react-bootstrap/Form";

// Controlado: el estado es de la página, que lo guarda en la URL
export default function Buscador({ texto, onTexto, orden, onOrden }) {
  return (
    <search className="d-flex gap-3 mb-4">
      <Form.Group controlId="texto" className="flex-grow-1">
        <Form.Label>Buscar por título o autor</Form.Label>
        <Form.Control type="search" value={texto} onChange={(e) => onTexto(e.target.value)} />
      </Form.Group>
      <Form.Group controlId="orden">
        <Form.Label>Ordenar por</Form.Label>
        <Form.Select value={orden} onChange={(e) => onOrden(e.target.value)}>
          <option value="titulo">Título</option>
          <option value="anio">Año</option>
        </Form.Select>
      </Form.Group>
    </search>
  );
}
