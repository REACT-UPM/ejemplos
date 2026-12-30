// EJERCICIO: ordena esta aplicación sin cambiar lo que hace.
//
// Es la lista de préstamos de la biblioteca. Funciona, pero todo está aquí.
// Trabaja en pasos pequeños y comprueba después de cada uno que sigue igual:
//
//   1. Lleva los fetch a api/prestamos.js. Esas funciones no saben nada de React.
//   2. Haz un hook, usePrestamos, que las use. ¿Qué estados desaparecen de aquí?
//   3. Busca los estados que se pueden calcular, y quítalos.
//   4. ¿Dónde debería vivir el filtro, para poder compartir la lista de atrasados?
//      ¿Y el nombre de quien atiende, para no escribirlo cada vez que se recarga?
//   5. Separa los componentes que se repitan o que tengan una tarea propia.
//      Decide también cuáles no merece la pena separar.
//
// Al terminar, App.jsx debería caber en una pantalla.
import { useEffect, useState } from "react";
import { BrowserRouter } from "react-router";
import Alert from "react-bootstrap/Alert";
import Badge from "react-bootstrap/Badge";
import Button from "react-bootstrap/Button";
import Container from "react-bootstrap/Container";
import Form from "react-bootstrap/Form";
import Table from "react-bootstrap/Table";

function Prestamos() {
  const [prestamos, setPrestamos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);
  const [filtro, setFiltro] = useState("todos");
  const [visibles, setVisibles] = useState([]);
  const [atrasados, setAtrasados] = useState(0);
  const [atiende, setAtiende] = useState("");
  const [cambiando, setCambiando] = useState(null);
  const [errorCambio, setErrorCambio] = useState(null);

  useEffect(() => {
    fetch("/api/prestamos")
      .then((res) => {
        if (!res.ok) throw new Error(`El servidor ha respondido ${res.status}`);
        return res.json();
      })
      .then((datos) => {
        setPrestamos(datos);
        setCargando(false);
      })
      .catch((err) => {
        setError(err);
        setCargando(false);
      });
  }, []);

  useEffect(() => {
    const hoy = new Date().toISOString().slice(0, 10);
    setAtrasados(prestamos.filter((p) => !p.devuelto && p.vence < hoy).length);
    if (filtro === "todos") setVisibles(prestamos);
    if (filtro === "atrasados") {
      setVisibles(prestamos.filter((p) => !p.devuelto && p.vence < hoy));
    }
    if (filtro === "devueltos") setVisibles(prestamos.filter((p) => p.devuelto));
  }, [prestamos, filtro]);

  function devolver(prestamo) {
    setCambiando(prestamo.id);
    setErrorCambio(null);
    fetch(`/api/prestamos/${prestamo.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ devuelto: !prestamo.devuelto }),
    })
      .then((res) => {
        if (!res.ok) throw new Error(`El servidor ha respondido ${res.status}`);
        return res.json();
      })
      .then((cambiado) => {
        setPrestamos(prestamos.map((p) => (p.id === cambiado.id ? cambiado : p)));
        setCambiando(null);
      })
      .catch((err) => {
        setErrorCambio(err);
        setCambiando(null);
      });
  }

  if (cargando) return <p role="status">Cargando...</p>;
  if (error) return <Alert variant="danger">No se han podido cargar los préstamos.</Alert>;

  return (
    <Container as="main" className="py-4">
      <h1>Préstamos</h1>
      <Form.Group controlId="atiende" className="mb-3">
        <Form.Label>Atiende</Form.Label>
        <Form.Control value={atiende} onChange={(e) => setAtiende(e.target.value)} />
      </Form.Group>
      <p>
        {atiende !== "" && `Hola, ${atiende}. `}
        {atrasados === 0 ? "No hay préstamos atrasados." : `Préstamos atrasados: ${atrasados}.`}
      </p>

      <div className="d-flex gap-2 mb-3">
        <Button
          variant={filtro === "todos" ? "dark" : "outline-dark"}
          aria-pressed={filtro === "todos"}
          onClick={() => setFiltro("todos")}
        >
          Todos
        </Button>
        <Button
          variant={filtro === "atrasados" ? "dark" : "outline-dark"}
          aria-pressed={filtro === "atrasados"}
          onClick={() => setFiltro("atrasados")}
        >
          Atrasados
        </Button>
        <Button
          variant={filtro === "devueltos" ? "dark" : "outline-dark"}
          aria-pressed={filtro === "devueltos"}
          onClick={() => setFiltro("devueltos")}
        >
          Devueltos
        </Button>
      </div>

      {errorCambio && <Alert variant="danger">No se ha guardado el cambio.</Alert>}
      {visibles.length === 0 && <Alert variant="info">No hay préstamos que enseñar.</Alert>}
      {visibles.length > 0 && (
        <Table>
          <thead>
            <tr>
              <th>Libro</th>
              <th>Persona</th>
              <th>Vence</th>
              <th>Estado</th>
              <th>Acción</th>
            </tr>
          </thead>
          <tbody>
            {visibles.map((p) => (
              <tr key={p.id}>
                <td>{p.titulo}</td>
                <td>{p.persona}</td>
                <td>{new Date(p.vence).toLocaleDateString("es")}</td>
                <td>
                  {p.devuelto && <Badge bg="success">Devuelto</Badge>}
                  {!p.devuelto && p.vence < new Date().toISOString().slice(0, 10) && (
                    <Badge bg="danger">Atrasado</Badge>
                  )}
                  {!p.devuelto && p.vence >= new Date().toISOString().slice(0, 10) && (
                    <Badge bg="secondary">Prestado</Badge>
                  )}
                </td>
                <td>
                  <Button
                    size="sm"
                    variant="outline-dark"
                    disabled={cambiando === p.id}
                    onClick={() => devolver(p)}
                  >
                    {p.devuelto ? "Deshacer" : "Devolver"}
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      )}
    </Container>
  );
}

export default function App() {
  return (
    <BrowserRouter useTransitions={false}>
      <Prestamos />
    </BrowserRouter>
  );
}
