import SinOptimizar from "./1-SinOptimizar";
import EstadoAbajo from "./2-EstadoAbajo";
import ConMemo from "./3-ConMemo";
import Medidor from "./Medidor";

// Escribe en los tres campos con la consola abierta y compara los milisegundos
export default function App() {
  return (
    <main>
      <Medidor id="1 sin optimizar">
        <SinOptimizar />
      </Medidor>
      <Medidor id="2 estado abajo">
        <EstadoAbajo />
      </Medidor>
      <Medidor id="3 con memo">
        <ConMemo />
      </Medidor>
    </main>
  );
}
