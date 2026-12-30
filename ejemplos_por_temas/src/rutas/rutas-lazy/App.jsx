import { lazy, Suspense } from "react";
import { BrowserRouter, Link, Outlet, Route, Routes, useLocation } from "react-router";
import { ErrorBoundary } from "react-error-boundary";
import Portada from "./Portada";

// Cada una acaba en su propio fichero .js, que se descarga al entrar en la ruta.
// lazy va fuera de los componentes: dentro, se crearía uno nuevo en cada render.
const Catalogo = lazy(() => import("./Catalogo"));
const Estadisticas = lazy(() => import("./Estadisticas"));

function Layout() {
  const { pathname } = useLocation();
  return (
    <>
      <nav>
        <Link to="/">Portada</Link> | <Link to="/catalogo">Catálogo</Link> |{" "}
        <Link to="/estadisticas">Estadísticas</Link>
      </nav>
      {/* El menú queda fuera: sigue visible mientras carga la página o si falla */}
      <ErrorBoundary
        fallback={<p role="alert">No se ha podido cargar la página. Recárgala.</p>}
        resetKeys={[pathname]}
      >
        <Suspense fallback={<p role="status">Cargando página...</p>}>
          <Outlet />
        </Suspense>
      </ErrorBoundary>
    </>
  );
}

// En otro proyecto: npm install react-router react-error-boundary
export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          {/* La primera página que se ve no se difiere: se necesita ya */}
          <Route index element={<Portada />} />
          <Route path="catalogo" element={<Catalogo />} />
          <Route path="estadisticas" element={<Estadisticas />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
