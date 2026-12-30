import { useState } from "react";

export default function Contador({ inicial = 0, max = 10 }) {
  const [cuenta, setCuenta] = useState(inicial);

  return (
    <section>
      <p>Cuenta: {cuenta}</p>
      <button onClick={() => setCuenta((c) => c + 1)} disabled={cuenta >= max}>
        Sumar
      </button>
      <button onClick={() => setCuenta(inicial)}>Reiniciar</button>
    </section>
  );
}
