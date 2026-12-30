import { useState } from "react";
import { useDispatch } from "react-redux";
import { tareaCreada } from "../redux/tareasSlice";

export default function NuevaTarea() {
  // Lo que se está escribiendo solo le importa a este componente: no va a Redux
  const [texto, setTexto] = useState("");
  const dispatch = useDispatch();

  function enviar(e) {
    e.preventDefault();
    if (texto.trim() === "") return;
    dispatch(tareaCreada(texto.trim()));
    setTexto("");
  }

  return (
    <form onSubmit={enviar}>
      <label htmlFor="nueva">Nueva tarea</label>{" "}
      <input
        id="nueva"
        value={texto}
        onChange={(e) => setTexto(e.target.value)}
      />{" "}
      <button>Añadir</button>
    </form>
  );
}
