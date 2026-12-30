import { useEffect, useState } from "react";

// El mismo reloj que RelojClase.jsx, con hooks
export default function RelojFuncion() {
  const [segundos, setSegundos] = useState(0);

  // Montado y desmontado, juntos en el mismo efecto
  useEffect(() => {
    const intervalo = setInterval(() => setSegundos((s) => s + 1), 1000);
    return () => clearInterval(intervalo);
  }, []);

  // Actualización: cuando cambia segundos.
  // Diferencia con componentDidUpdate: este efecto también se ejecuta al montar.
  useEffect(() => {
    document.title = `${segundos} segundos`;
  }, [segundos]);

  return <p>Han pasado {segundos} segundos</p>;
}
