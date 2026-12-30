// Simula un componente caro: 200 filas que tardan medio milisegundo cada una
function trabajar(ms) {
  const inicio = performance.now();
  while (performance.now() - inicio < ms);
}

function FilaLenta({ texto }) {
  trabajar(0.5);
  return <li>{texto}</li>;
}

const FILAS = Array.from({ length: 200 }, (_, i) => `Fila ${i + 1}`);

export default function ListaLenta({ onElegir }) {
  return (
    <ul style={{ height: 120, overflow: "auto" }} onClick={onElegir}>
      {FILAS.map((f) => (
        <FilaLenta key={f} texto={f} />
      ))}
    </ul>
  );
}
