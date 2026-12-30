import { useEffect, useState } from "react";

// Como useState, pero el valor sobrevive a la recarga de la página
export function useLocalStorage(clave, valorInicial) {
  // La función solo se ejecuta en el primer render: leer del disco es lento
  const [valor, setValor] = useState(() => {
    try {
      const guardado = localStorage.getItem(clave);
      return guardado === null ? valorInicial : JSON.parse(guardado);
    } catch {
      // Lo guardado no es JSON válido, o el navegador bloquea el almacenamiento
      return valorInicial;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(clave, JSON.stringify(valor));
    } catch (err) {
      console.warn(`No se ha podido guardar "${clave}"`, err);
    }
  }, [clave, valor]);

  return [valor, setValor];
}
