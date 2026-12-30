import { Navigate, Outlet, useLocation } from "react-router";
import { useSesion } from "./useSesion";

// Ruta sin path: envuelve a las que necesitan sesión y, si se indica, un rol
export default function RutaProtegida({ rol }) {
  const { usuario } = useSesion();
  const location = useLocation();

  if (!usuario) {
    // replace: al pulsar Atrás no se vuelve a la página protegida
    // state: el login sabrá a qué página hay que volver
    return <Navigate to="/login" replace state={{ desde: location }} />;
  }

  // Hay sesión, pero sin permiso: volver a pedir el login no serviría de nada
  if (rol && usuario.rol !== rol) {
    return <p role="alert">No tienes permiso para ver esta página.</p>;
  }

  return <Outlet />;
}
