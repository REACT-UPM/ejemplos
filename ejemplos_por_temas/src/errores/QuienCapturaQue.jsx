import { useState } from "react";
import { ErrorBoundary } from "react-error-boundary";

// Cada botón lanza un error en un sitio distinto. Antes de pulsarlo, di quién
// lo va a capturar: el error boundary, un try/catch o nadie.
// Mira la consola: cuando no lo captura nadie, solo se ve ahí.

function Recambio({ error, resetErrorBoundary }) {
  return (
    <div role="alert">
      <p>Lo ha capturado el error boundary: {error.message}</p>
      <button onClick={resetErrorBoundary}>Volver a empezar</button>
    </div>
  );
}

function Panel() {
  const [romper, setRomper] = useState(false);
  const [aviso, setAviso] = useState("");

  if (romper) {
    throw new Error("fallo al pintar");
  }

  function enClic() {
    throw new Error("fallo en un clic");
  }

  function enClicConTry() {
    try {
      throw new Error("fallo en un clic con try/catch");
    } catch (error) {
      setAviso("Lo ha capturado el try/catch: " + error.message);
    }
  }

  async function enFetch() {
    const res = await fetch("/pruebas/404");
    if (!res.ok) throw new Error("fallo en un fetch, " + res.status);
  }

  function enAction() {
    throw new Error("fallo en la action de un formulario");
  }

  return (
    <div>
      <button onClick={() => setRomper(true)}>Al pintar</button>{" "}
      <button onClick={enClic}>En un clic</button>{" "}
      <button onClick={enClicConTry}>En un clic, con try/catch</button>{" "}
      <button onClick={enFetch}>En un fetch</button>
      <form action={enAction}>
        <button>En la action de un formulario</button>
      </form>
      <p role="status">{aviso}</p>
    </div>
  );
}

export default function QuienCapturaQue() {
  return (
    <div style={{ textAlign: "left" }}>
      <h2>¿Quién captura cada error?</h2>
      <ErrorBoundary FallbackComponent={Recambio}>
        <Panel />
      </ErrorBoundary>
    </div>
  );
}
