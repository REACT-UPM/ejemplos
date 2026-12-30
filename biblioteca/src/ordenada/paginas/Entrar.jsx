import { Navigate, useLocation } from "react-router";
import Button from "react-bootstrap/Button";
import Form from "react-bootstrap/Form";
import { useSesion } from "../sesion/SesionContext";

export default function Entrar() {
  const { usuario, entrar } = useSesion();
  const location = useLocation();

  // En cuanto hay sesión, vuelve a la página que se pidió, o al catálogo
  if (usuario) {
    return <Navigate to={location.state?.desde ?? "/"} replace />;
  }

  return (
    <>
      <title>Entrar | Biblioteca</title>
      <h1>Entrar</h1>
      <form action={(datos) => entrar(datos.get("nombre").trim())}>
        <Form.Group className="mb-3" controlId="nombre">
          <Form.Label>Nombre</Form.Label>
          <Form.Control name="nombre" required pattern=".*\S.*" title="Escribe tu nombre" />
        </Form.Group>
        <Button type="submit">Entrar</Button>
      </form>
    </>
  );
}
