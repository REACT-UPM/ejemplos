import Card from "react-bootstrap/Card";
import { autorDe } from "../catalogo";

// Recibe un libro y lo pinta. Nada más: ni estado, ni contexto, ni peticiones.
export default function TarjetaLibro({ libro, children }) {
  return (
    <Card as="article" className="h-100">
      <Card.Body>
        <Card.Title as="h2" className="h5">{libro.titulo}</Card.Title>
        <Card.Text>
          {autorDe(libro)} ({libro.anio ?? "sin fecha"})
        </Card.Text>
        {children}
      </Card.Body>
    </Card>
  );
}
