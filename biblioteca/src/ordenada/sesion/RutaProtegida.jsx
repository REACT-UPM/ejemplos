import { Navigate, Outlet, useLocation } from "react-router";
import { useSesion } from "./SesionContext";

export default function RutaProtegida() {
  const { usuario } = useSesion();
  const location = useLocation();

  if (!usuario) {
    // Entrar sabrá a qué página hay que volver
    return <Navigate to="/entrar" replace state={{ desde: location }} />;
  }
  return <Outlet />;
}
