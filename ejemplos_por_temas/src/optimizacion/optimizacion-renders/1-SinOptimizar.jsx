import { useState } from "react";
import ListaLenta from "./ListaLenta";

// Cada letra cambia el estado de este componente y repinta también la lista
export default function SinOptimizar() {
  const [texto, setTexto] = useState("");

  return (
    <section>
      <h2>1. Sin optimizar</h2>
      <input aria-label="Sin optimizar" value={texto} onChange={(e) => setTexto(e.target.value)} />
      <ListaLenta />
    </section>
  );
}
