// EJEMPLO DE LO QUE NO HAY QUE HACER.
// Funciona, y hace lo mismo que la versión ordenada. Pero está todo aquí:
// las páginas, los datos, la sesión, los favoritos y las reglas de negocio.
// Para leerla, busca dónde se cambiaría cada una de estas cosas:
//   - «Anónimo» por «Autor desconocido»
//   - la dirección del servidor
//   - qué pasa cuando falla una petición
import { useEffect, useState } from "react";
import { BrowserRouter, Link, Navigate, NavLink, Route, Routes } from "react-router";
import { useLocation, useNavigate, useParams, useSearchParams } from "react-router";
import Alert from "react-bootstrap/Alert";
import Button from "react-bootstrap/Button";
import Card from "react-bootstrap/Card";
import Container from "react-bootstrap/Container";
import Form from "react-bootstrap/Form";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import Spinner from "react-bootstrap/Spinner";

function Todo() {
  const [libros, setLibros] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);
  const [visibles, setVisibles] = useState([]);
  const [favoritos, setFavoritos] = useState(
    JSON.parse(localStorage.getItem("biblioteca.favoritos") ?? "[]")
  );
  const [usuario, setUsuario] = useState(
    JSON.parse(localStorage.getItem("biblioteca.usuario") ?? "null")
  );
  const [encontrados, setEncontrados] = useState([]);
  const [buscando, setBuscando] = useState(false);
  const [errorBusqueda, setErrorBusqueda] = useState(null);
  const [guardando, setGuardando] = useState(false);
  const [errorGuardar, setErrorGuardar] = useState(null);
  const [intento, setIntento] = useState(0);
  const [params, setParams] = useSearchParams();
  const location = useLocation();
  const navigate = useNavigate();
  const texto = params.get("q") ?? "";
  const orden = params.get("orden") ?? "titulo";

  useEffect(() => {
    setCargando(true);
    setError(null);
    fetch("/api/libros")
      .then((res) => {
        if (!res.ok) throw new Error(`El servidor ha respondido ${res.status}`);
        return res.json();
      })
      .then((datos) => {
        setLibros(datos);
        setCargando(false);
      })
      .catch((err) => {
        setError(err);
        setCargando(false);
      });
  }, [intento]);

  useEffect(() => {
    const buscado = texto.trim().toLowerCase();
    setVisibles(
      libros
        .filter((l) => `${l.titulo} ${l.autor ?? ""}`.toLowerCase().includes(buscado))
        .sort((a, b) =>
          orden === "anio" ? a.anio - b.anio : a.titulo.localeCompare(b.titulo, "es")
        )
    );
  }, [libros, texto, orden]);

  useEffect(() => {
    if (location.pathname !== "/explorar" || texto === "") return;
    const controller = new AbortController();
    setBuscando(true);
    setErrorBusqueda(null);
    fetch(
      `https://openlibrary.org/search.json?q=${encodeURIComponent(texto)}` +
        "&fields=key,title,author_name,first_publish_year&limit=12",
      { signal: controller.signal }
    )
      .then((res) => {
        if (!res.ok) throw new Error(`El servidor ha respondido ${res.status}`);
        return res.json();
      })
      .then((datos) => {
        setEncontrados(datos.docs);
        setBuscando(false);
      })
      .catch((err) => {
        if (controller.signal.aborted) return;
        setErrorBusqueda(err);
        setBuscando(false);
      });
    return () => controller.abort();
  }, [location.pathname, texto, intento]);

  function cambiarFavorito(id) {
    const nuevos = favoritos.includes(id)
      ? favoritos.filter((i) => i !== id)
      : [...favoritos, id];
    setFavoritos(nuevos);
    localStorage.setItem("biblioteca.favoritos", JSON.stringify(nuevos));
  }

  function cambiarParam(nombre, valor) {
    const nuevos = new URLSearchParams(params);
    if (valor) nuevos.set(nombre, valor);
    else nuevos.delete(nombre);
    setParams(nuevos, { replace: true });
  }

  function entrar(datos) {
    const nuevo = { nombre: datos.get("nombre").trim() };
    setUsuario(nuevo);
    localStorage.setItem("biblioteca.usuario", JSON.stringify(nuevo));
  }

  function salir() {
    setUsuario(null);
    localStorage.removeItem("biblioteca.usuario");
  }

  function guardar(e) {
    e.preventDefault();
    const datos = new FormData(e.currentTarget);
    setGuardando(true);
    setErrorGuardar(null);
    fetch("/api/libros", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        titulo: datos.get("titulo").trim(),
        autor: datos.get("autor").trim() || undefined,
        anio: Number(datos.get("anio")),
      }),
    })
      .then((res) => {
        if (!res.ok) throw new Error(`El servidor ha respondido ${res.status}`);
        return res.json();
      })
      .then((nuevo) => {
        setLibros([...libros, nuevo]);
        setGuardando(false);
        navigate("/");
      })
      .catch((err) => {
        setErrorGuardar(err);
        setGuardando(false);
      });
  }

  const spinner = (
    <Spinner role="status">
      <span className="visually-hidden">Cargando</span>
    </Spinner>
  );

  const avisoError = (
    <Alert variant="danger">
      No se han podido cargar los libros.{" "}
      <Button size="sm" variant="outline-danger" onClick={() => setIntento(intento + 1)}>
        Reintentar
      </Button>
    </Alert>
  );

  // Un componente dentro de otro no: por eso es una función que devuelve JSX
  function botonFavorito(libro) {
    const es = favoritos.includes(libro.id);
    return (
      <Button
        size="sm"
        variant={es ? "danger" : "outline-danger"}
        aria-label={`${es ? "Quitar de" : "Añadir a"} favoritos: ${libro.titulo}`}
        onClick={() => cambiarFavorito(libro.id)}
      >
        {es ? "Quitar de favoritos" : "Añadir a favoritos"}
      </Button>
    );
  }

  const catalogo = (
    <>
      <title>Catálogo | Biblioteca</title>
      <h1>Catálogo</h1>
      <search className="d-flex gap-3 mb-4">
        <Form.Group controlId="texto" className="flex-grow-1">
          <Form.Label>Buscar por título o autor</Form.Label>
          <Form.Control
            type="search"
            value={texto}
            onChange={(e) => cambiarParam("q", e.target.value)}
          />
        </Form.Group>
        <Form.Group controlId="orden">
          <Form.Label>Ordenar por</Form.Label>
          <Form.Select value={orden} onChange={(e) => cambiarParam("orden", e.target.value)}>
            <option value="titulo">Título</option>
            <option value="anio">Año</option>
          </Form.Select>
        </Form.Group>
      </search>
      {cargando && spinner}
      {error && avisoError}
      {!cargando && !error && visibles.length === 0 && (
        <Alert variant="info">Ningún libro coincide con la búsqueda.</Alert>
      )}
      <ul className="lista-libros">
        {visibles.map((libro) => (
          <li key={libro.id}>
            <Card as="article" className="h-100">
              <Card.Body>
                <Card.Title as="h2" className="h5">{libro.titulo}</Card.Title>
                <Card.Text>{libro.autor ?? "Anónimo"} ({libro.anio ?? "sin fecha"})</Card.Text>
                {botonFavorito(libro)}{" "}
                <Link to={`/libros/${libro.id}`} aria-label={`Ver ${libro.titulo}`}>Ver</Link>
              </Card.Body>
            </Card>
          </li>
        ))}
      </ul>
    </>
  );

  const paginaFavoritos = (
    <>
      <title>Favoritos | Biblioteca</title>
      <h1>Favoritos</h1>
      {cargando && spinner}
      {error && avisoError}
      {!cargando && !error && favoritos.length === 0 && (
        <Alert variant="info">Todavía no tienes favoritos.</Alert>
      )}
      <ul className="lista-libros">
        {libros
          .filter((l) => favoritos.includes(l.id))
          .map((libro) => (
            <li key={libro.id}>
              <Card as="article" className="h-100">
                <Card.Body>
                  <Card.Title as="h2" className="h5">{libro.titulo}</Card.Title>
                  <Card.Text>{libro.autor ?? "Anónimo"} ({libro.anio ?? "sin fecha"})</Card.Text>
                  {botonFavorito(libro)}
                </Card.Body>
              </Card>
            </li>
          ))}
      </ul>
    </>
  );

  const explorar = (
    <>
      <title>Explorar | Biblioteca</title>
      <h1>Explorar Open Library</h1>
      <Form
        key={texto}
        className="d-flex gap-2 align-items-end mb-4"
        onSubmit={(e) => {
          e.preventDefault();
          setParams({ q: new FormData(e.currentTarget).get("q").trim() });
        }}
      >
        <Form.Group controlId="explorar" className="flex-grow-1">
          <Form.Label>Título, autor o tema</Form.Label>
          <Form.Control name="q" type="search" required defaultValue={texto} />
        </Form.Group>
        <Button type="submit">Buscar</Button>
      </Form>
      {buscando && spinner}
      {errorBusqueda && avisoError}
      {texto !== "" && !buscando && !errorBusqueda && encontrados.length === 0 && (
        <Alert variant="info">Open Library no tiene nada con ese texto.</Alert>
      )}
      {!buscando && !errorBusqueda && (
        <ul className="lista-libros">
          {encontrados.map((doc) => (
            <li key={doc.key}>
              <Card as="article" className="h-100">
                <Card.Body>
                  <Card.Title as="h2" className="h5">{doc.title}</Card.Title>
                  <Card.Text>
                    {doc.author_name?.join(", ") ?? "Anónimo"} ({doc.first_publish_year ?? "sin fecha"})
                  </Card.Text>
                </Card.Body>
              </Card>
            </li>
          ))}
        </ul>
      )}
    </>
  );

  const nuevo = (
    <>
      <title>Nuevo libro | Biblioteca</title>
      <h1>Nuevo libro</h1>
      <Form onSubmit={guardar}>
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
        {errorGuardar && <Alert variant="danger">No se ha guardado. Vuelve a intentarlo.</Alert>}
        <Button type="submit" disabled={guardando}>
          {guardando ? "Guardando..." : "Guardar"}
        </Button>
      </Form>
    </>
  );

  const paginaEntrar = (
    <>
      <title>Entrar | Biblioteca</title>
      <h1>Entrar</h1>
      <form action={entrar}>
        <Form.Group className="mb-3" controlId="nombre">
          <Form.Label>Nombre</Form.Label>
          <Form.Control name="nombre" required pattern=".*\S.*" title="Escribe tu nombre" />
        </Form.Group>
        <Button type="submit">Entrar</Button>
      </form>
    </>
  );

  return (
    <>
      <Navbar bg="dark" data-bs-theme="dark" className="mb-4">
        <Container>
          <Navbar.Brand>Biblioteca</Navbar.Brand>
          <Nav className="me-auto">
            <Nav.Link as={NavLink} to="/" end>Catálogo</Nav.Link>
            <Nav.Link as={NavLink} to="/favoritos">Favoritos ({favoritos.length})</Nav.Link>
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
      <Container as="main">
        <Routes>
          <Route path="/" element={catalogo} />
          <Route path="/favoritos" element={paginaFavoritos} />
          <Route path="/explorar" element={explorar} />
          <Route
            path="/nuevo"
            element={usuario ? nuevo : <Navigate to="/entrar" replace state={{ desde: "/nuevo" }} />}
          />
          <Route
            path="/entrar"
            element={
              usuario ? <Navigate to={location.state?.desde ?? "/"} replace /> : paginaEntrar
            }
          />
          <Route
            path="/libros/:id"
            element={
              <Ficha
                libros={libros}
                cargando={cargando}
                error={error}
                spinner={spinner}
                avisoError={avisoError}
                botonFavorito={botonFavorito}
              />
            }
          />
          <Route path="*" element={<h1>Página no encontrada</h1>} />
        </Routes>
      </Container>
    </>
  );
}

// La única que está fuera: useParams solo ve el id dentro de su ruta.
// Mira cuántas cosas hay que pasarle.
function Ficha({ libros, cargando, error, spinner, avisoError, botonFavorito }) {
  const { id } = useParams();
  if (cargando) return spinner;
  if (error) return avisoError;
  const libro = libros.find((l) => l.id === Number(id));
  if (!libro) return <h1>Página no encontrada</h1>;
  return (
    <article>
      <title>{`${libro.titulo} | Biblioteca`}</title>
      <h1>{libro.titulo}</h1>
      <p>Autor: {libro.autor ?? "Anónimo"}</p>
      <p>Año: {libro.anio}</p>
      {botonFavorito(libro)}
      <p className="mt-4"><Link to="/">Volver al catálogo</Link></p>
    </article>
  );
}

export default function App() {
  return (
    <BrowserRouter useTransitions={false}>
      <Todo />
    </BrowserRouter>
  );
}
