import { Navigate, useLocation } from "react-router";
import { useSesion } from "./useSesion";

export default function Login() {
  const { usuario, entrar } = useSesion();
  const location = useLocation();

  // En cuanto hay sesión, vuelve a la página que se pidió, o a la portada
  if (usuario) {
    return <Navigate to={location.state?.desde ?? "/"} replace />;
  }

  return (
    <form action={(formData) => entrar(formData.get("nombre"), formData.get("rol"))}>
      <label>
        Nombre <input name="nombre" required />
      </label>{" "}
      <label>
        Rol{" "}
        <select name="rol">
          <option value="lector">Lector</option>
          <option value="admin">Administrador</option>
        </select>
      </label>{" "}
      <button>Entrar</button>
    </form>
  );
}
