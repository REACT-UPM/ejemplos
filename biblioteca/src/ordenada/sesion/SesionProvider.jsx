import { useLocalStorage } from "../hooks/useLocalStorage";
import { SesionContext } from "./SesionContext";

// Sesión de mentira: guarda un nombre, sin contraseña ni servidor.
// En una de verdad, la sesión la crea y la comprueba el servidor.
export default function SesionProvider({ children }) {
  const [usuario, setUsuario] = useLocalStorage("biblioteca.usuario", null);

  const sesion = {
    usuario,
    entrar: (nombre) => setUsuario({ nombre }),
    salir: () => setUsuario(null),
  };

  return <SesionContext value={sesion}>{children}</SesionContext>;
}
