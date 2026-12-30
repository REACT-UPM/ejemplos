import { useEffect, useState } from "react";

// Devuelve el valor con retraso: solo cambia cuando lleva "ms" sin cambiar
export function useDebounce(valor, ms = 500) {
  const [retrasado, setRetrasado] = useState(valor);

  useEffect(() => {
    const id = setTimeout(() => setRetrasado(valor), ms);
    // Si valor cambia antes de tiempo, se cancela y se vuelve a empezar
    return () => clearTimeout(id);
  }, [valor, ms]);

  return retrasado;
}
