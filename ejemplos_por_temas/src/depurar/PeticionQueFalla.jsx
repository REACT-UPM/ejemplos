import { useState } from "react";

// SÍNTOMA: al pulsar «Cargar usuario» sale un mensaje que habla de un token «<»
// que no es JSON. El fichero public/usuario.json existe y es correcto.
//
// Abre la pestaña Network, pulsa el botón y selecciona la petición. Mira por
// este orden la URL, el código de estado y la pestaña Response. ¿Qué ha
// contestado el servidor en realidad?
export default function PeticionQueFalla() {
  const [mensaje, setMensaje] = useState("");

  async function cargar() {
    try {
      const res = await fetch("/usuarios.json");
      const usuario = await res.json();
      setMensaje(`Hola, ${usuario.name}`);
    } catch (error) {
      setMensaje(error.message);
    }
  }

  return (
    <div style={{ textAlign: "left" }}>
      <h2>Usuario</h2>
      <button onClick={cargar}>Cargar usuario</button>
      <p>{mensaje}</p>
    </div>
  );
}
