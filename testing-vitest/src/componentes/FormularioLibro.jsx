import { useState } from "react";

export default function FormularioLibro({ onGuardar }) {
  const [error, setError] = useState("");

  function enviar(formData) {
    const titulo = formData.get("titulo").trim();
    if (!titulo) {
      setError("Escribe un título");
      return;
    }
    setError("");
    onGuardar({ titulo });
  }

  return (
    <form action={enviar}>
      <label htmlFor="titulo">Título</label>
      <input id="titulo" name="titulo" />
      <button>Guardar</button>
      {error && <p role="alert">{error}</p>}
    </form>
  );
}
