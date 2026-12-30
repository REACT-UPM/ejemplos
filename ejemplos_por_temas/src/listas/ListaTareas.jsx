import { useState } from "react";

// Las tres operaciones más comunes con una lista guardada en el estado:
// añadir, modificar y borrar. Ninguna cambia el array que ya había: las tres
// crean uno nuevo, y así React sabe que tiene que volver a pintar.
export default function ListaTareas() {
  const [tareas, setTareas] = useState([
    { id: "t1", texto: "Instalar Node", hecha: true },
    { id: "t2", texto: "Clonar los ejemplos", hecha: false },
  ]);

  // Lo que se está escribiendo, igual que en TextInput.jsx de la lista de la compra
  const [texto, setTexto] = useState("");

  function añadir() {
    if (!texto.trim()) return;
    const nueva = { id: crypto.randomUUID(), texto, hecha: false };
    setTareas((prev) => [...prev, nueva]);
    setTexto("");
  }

  // map: la tarea con ese id se cambia por una copia; las demás pasan igual
  function cambiar(id) {
    setTareas((prev) =>
      prev.map((t) => (t.id === id ? { ...t, hecha: !t.hecha } : t))
    );
  }

  // filter: se quedan todas menos la que tiene ese id
  function borrar(id) {
    setTareas((prev) => prev.filter((t) => t.id !== id));
  }

  return (
    <div style={{ textAlign: "left" }}>
      <h2>Tareas</h2>
      <input
        value={texto}
        onChange={(e) => setTexto(e.target.value)}
        placeholder="Nueva tarea"
      />{" "}
      <button onClick={añadir}>Añadir</button>

      <ul>
        {tareas.map((t) => (
          <li key={t.id}>
            <span style={{ textDecoration: t.hecha ? "line-through" : "none" }}>
              {t.texto}
            </span>{" "}
            <button onClick={() => cambiar(t.id)}>
              {t.hecha ? "Deshacer" : "Hecha"}
            </button>{" "}
            <button onClick={() => borrar(t.id)}>Borrar</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
