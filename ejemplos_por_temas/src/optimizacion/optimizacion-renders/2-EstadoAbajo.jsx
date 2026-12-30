import { useState } from "react";
import ListaLenta from "./ListaLenta";

function Campo() {
  const [texto, setTexto] = useState("");
  return (
    <input aria-label="Estado abajo" value={texto} onChange={(e) => setTexto(e.target.value)} />
  );
}

// El estado baja al único componente que lo usa: la lista ya no se entera.
// No hace falta ninguna función de memoización.
export default function EstadoAbajo() {
  return (
    <section>
      <h2>2. Bajar el estado</h2>
      <Campo />
      <ListaLenta />
    </section>
  );
}
