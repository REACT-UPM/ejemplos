import { BrowserRouter, Link, Outlet, Route, Routes } from "react-router";
import Login from "./Login";
import RutaProtegida from "./RutaProtegida";
import SesionProvider from "./SesionProvider";
import { useSesion } from "./useSesion";

function Layout() {
  const { usuario, salir } = useSesion();
  return (
    <>
      <nav>
        <Link to="/">Portada</Link> | <Link to="/perfil">Perfil</Link> |{" "}
        <Link to="/admin">Administración</Link>{" "}
        {usuario && <button onClick={salir}>Salir ({usuario.nombre})</button>}
      </nav>
      <Outlet />
    </>
  );
}

// En otro proyecto: npm install react-router
export default function App() {
  return (
    <BrowserRouter>
      <SesionProvider>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<h1>Portada, para todos</h1>} />
            <Route path="login" element={<Login />} />
            <Route element={<RutaProtegida />}>
              <Route path="perfil" element={<h1>Perfil, con sesión</h1>} />
            </Route>
            <Route element={<RutaProtegida rol="admin" />}>
              <Route path="admin" element={<h1>Administración, solo admin</h1>} />
            </Route>
            <Route path="*" element={<h1>No encontrada</h1>} />
          </Route>
        </Routes>
      </SesionProvider>
    </BrowserRouter>
  );
}
