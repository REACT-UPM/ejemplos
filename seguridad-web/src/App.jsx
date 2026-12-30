import { useState } from "react";
import Xss from "./casos/1-xss/Xss.jsx";
import Token from "./casos/2-token/Token.jsx";
import Permisos from "./casos/3-permisos/Permisos.jsx";
import Csrf from "./casos/4-csrf/Csrf.jsx";
import Secretos from "./casos/5-secretos/Secretos.jsx";
import Ia from "./casos/6-ia/Ia.jsx";
import { pedir } from "./pedir.js";

// Cada caso está en su carpeta, con una versión mala y otra buena. Los
// comentarios de cada fichero dicen qué hace el atacante, por qué le funciona y
// qué lo corrige.
const CASOS = [
  { nombre: "1. XSS", Caso: Xss },
  { nombre: "2. Robo del token", Caso: Token },
  { nombre: "3. Permisos", Caso: Permisos },
  { nombre: "4. CSRF", Caso: Csrf },
  { nombre: "5. Secretos", Caso: Secretos },
  { nombre: "6. Respuesta de una IA", Caso: Ia },
];

export default function App() {
  const [elegido, setElegido] = useState(0);
  const { nombre, Caso } = CASOS[elegido];

  async function reiniciar() {
    localStorage.removeItem("token");
    await pedir("/api/logout", { method: "POST" });
    await pedir("/api/reiniciar", { method: "POST" });
    window.location.reload();
  }

  return (
    <main>
      <nav aria-label="Casos">
        {CASOS.map((c, i) => (
          <button
            key={c.nombre}
            aria-current={i === elegido ? "page" : undefined}
            onClick={() => setElegido(i)}
          >
            {c.nombre}
          </button>
        ))}
        <button onClick={reiniciar}>Reiniciar los datos</button>
      </nav>
      <h1>{nombre}</h1>
      <Caso />
    </main>
  );
}
