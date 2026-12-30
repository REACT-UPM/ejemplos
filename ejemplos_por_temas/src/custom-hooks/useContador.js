import { useState } from "react";

export function useContador(inicial = 0) {
  const [cuenta, setCuenta] = useState(inicial);
  const sumar = () => setCuenta((c) => c + 1);
  const reiniciar = () => setCuenta(inicial);
  return { cuenta, sumar, reiniciar };
}
