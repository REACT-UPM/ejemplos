import { memo, useCallback, useState } from "react";
import ListaLenta from "./ListaLenta";

const ListaMemo = memo(ListaLenta);

// Cuando el estado no se puede bajar: memo compara las props y se salta el repintado
export default function ConMemo() {
  const [texto, setTexto] = useState("");
  const [elegida, setElegida] = useState("ninguna");

  // Sin useCallback, la función sería nueva en cada render y memo no serviría de nada
  const elegir = useCallback((e) => setElegida(e.target.textContent), []);

  return (
    <section>
      <h2>3. memo y useCallback</h2>
      <input aria-label="Con memo" value={texto} onChange={(e) => setTexto(e.target.value)} />{" "}
      <span>
        Texto: {texto} | Elegida: {elegida}
      </span>
      <ListaMemo onElegir={elegir} />
    </section>
  );
}
