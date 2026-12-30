import { NavLink } from "react-router";
import Button from "react-bootstrap/Button";
import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import { useFavoritos } from "../favoritos/FavoritosContext";
import { useSesion } from "../sesion/SesionContext";

export default function Cabecera() {
  const { ids } = useFavoritos();
  const { usuario, salir } = useSesion();

  return (
    <Navbar bg="dark" data-bs-theme="dark" className="mb-4">
      <Container>
        <Navbar.Brand>Biblioteca</Navbar.Brand>
        <Nav className="me-auto">
          <Nav.Link as={NavLink} to="/" end>Catálogo</Nav.Link>
          <Nav.Link as={NavLink} to="/favoritos">Favoritos ({ids.length})</Nav.Link>
          <Nav.Link as={NavLink} to="/explorar">Explorar</Nav.Link>
          <Nav.Link as={NavLink} to="/nuevo">Nuevo libro</Nav.Link>
        </Nav>
        {usuario ? (
          <Navbar.Text>
            {usuario.nombre}{" "}
            <Button size="sm" variant="outline-light" onClick={salir}>Salir</Button>
          </Navbar.Text>
        ) : (
          <Nav.Link as={NavLink} to="/entrar" className="text-light">Entrar</Nav.Link>
        )}
      </Container>
    </Navbar>
  );
}
