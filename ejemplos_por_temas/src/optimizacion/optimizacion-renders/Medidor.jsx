import { Profiler } from "react";

// Escribe en la consola cada vez que se repinta algo de lo que envuelve.
// Profiler solo mide en desarrollo: en el build normal no hace nada.
export default function Medidor({ id, children }) {
  return (
    <Profiler
      id={id}
      onRender={(nombre, fase, ms) => console.log(`${nombre} | ${fase} | ${ms.toFixed(1)} ms`)}
    >
      {children}
    </Profiler>
  );
}
