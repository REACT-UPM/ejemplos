import { Link, Outlet, Route, Routes } from "react-router";
import Contador from "./componentes/Contador";
import FormularioLibro from "./componentes/FormularioLibro";
import ListaUsuarios from "./componentes/ListaUsuarios";
import Login from "./sesion/Login";
import RutaProtegida from "./sesion/RutaProtegida";
import { useSesion } from "./sesion/useSesion";

function Layout() {
  const { usuario, salir } = useSesion();
  return (
    <>
      <nav>
        <Link to="/">Inicio</Link> <Link to="/perfil">Perfil</Link>{" "}
        {usuario && <button onClick={salir}>Salir</button>}
      </nav>
      <Outlet />
    </>
  );
}

function Inicio() {
  return (
    <>
      <h1>Inicio</h1>
      <Contador />
      <FormularioLibro onGuardar={(libro) => console.log(libro)} />
      <ListaUsuarios />
    </>
  );
}

function Perfil() {
  const { usuario } = useSesion();
  return <h1>Perfil de {usuario.nombre}</h1>;
}

// BrowserRouter está en main.jsx: así los tests pueden usar MemoryRouter
export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Inicio />} />
        <Route path="login" element={<Login />} />
        <Route element={<RutaProtegida />}>
          <Route path="perfil" element={<Perfil />} />
        </Route>
      </Route>
    </Routes>
  );
}
