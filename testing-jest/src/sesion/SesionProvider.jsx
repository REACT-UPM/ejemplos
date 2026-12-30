import { useState } from "react";
import { SesionContext } from "./SesionContext";

// Sesión simulada y solo en memoria: al recargar se pierde
export default function SesionProvider({ children }) {
  const [usuario, setUsuario] = useState(null);

  const sesion = {
    usuario,
    entrar: (nombre, rol) => setUsuario({ nombre, rol }),
    salir: () => setUsuario(null),
  };

  return <SesionContext value={sesion}>{children}</SesionContext>;
}
