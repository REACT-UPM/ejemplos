import { useState } from "react";
import ContadorClase from "./ContadorClase";
import RelojClase from "./RelojClase";
import RelojFuncion from "./RelojFuncion";

export default function App() {
  const [visible, setVisible] = useState(true);

  return (
    <div>
      <ContadorClase inicial={5} />
      <hr />
      {/* Al ocultarlos se desmontan: los intervalos tienen que pararse */}
      <button onClick={() => setVisible(!visible)}>{visible ? "Ocultar" : "Mostrar"} relojes</button>
      {visible && <RelojClase />}
      {visible && <RelojFuncion />}
    </div>
  );
}
