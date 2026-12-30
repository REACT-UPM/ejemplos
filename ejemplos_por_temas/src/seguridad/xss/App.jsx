import ComentarioSeguro from "./ComentarioSeguro";
import ComentarioInseguro from "./ComentarioInseguro";
import EnlaceSeguro from "./EnlaceSeguro";
import EnlaceInseguro from "./EnlaceInseguro";
import { useState } from "react";

// 🔴 OCULTAR UN BOTÓN NO ES AUTORIZAR
// {usuario.esAdmin && <Boton />} es interfaz, no seguridad: en el
// cliente decides qué ENSEÑAS; en el servidor decides qué se PUEDE HACER.
// Todo lo que corre en el navegador lo controla el usuario.
//
// Pruébalo: ahora mismo no eres admin y el botón no aparece. Hazte
// admin tú mismo, de cualquiera de estas dos formas:
//   a) Developer tools (F12) > pestaña Console, escribe esto y recarga:
//        localStorage.setItem("esAdmin", "true")
//   b) Con la extensión React DevTools: pestaña Components > PanelAdmin
//      > hooks > State, y cambia false por true.
// El botón aparece y "funciona". Si la acción la hiciera un servidor que
// se fiara del cliente, acabarías de borrarlo todo. La solución NO está
// aquí: el servidor tiene que comprobar quién hace la petición (su sesión)
// y si tiene permiso, aunque el botón esté oculto.
// (Para deshacerlo: localStorage.removeItem("esAdmin") y recarga.)
function PanelAdmin() {
  const [esAdmin] = useState(localStorage.getItem("esAdmin") === "true");

  function borrarTodo() {
    alert("🗑️ ¡Borrado todo! Nadie ha comprobado si eras admin de verdad.");
  }

  return (
    <div>
      <h2>🔴 Ocultar un botón no es autorizar</h2>
      <p>Mira el comentario del fichero App.jsx para hackearlo.</p>
      <p>¿Eres admin? {esAdmin ? "Sí" : "No"}</p>
      {/* 👈 Solo esconde el botón. No impide que nadie haga la acción. */}
      {esAdmin && <button onClick={borrarTodo}>Borrar todo</button>}
    </div>
  );
}

// Dos casos de XSS distintos, cada uno con su versión segura/insegura
// una junto a la otra: texto insertado en el DOM
// (dangerouslySetInnerHTML) y URLs usadas como href (esquema
// javascript:). Pega el mismo payload en las dos versiones de cada
// caso y compara qué pasa.
export default function App() {
  return (
    <div>
      <h1>XSS: JSX normal vs dangerouslySetInnerHTML</h1>
      <ComentarioSeguro />
      <hr />
      <ComentarioInseguro />

      <h1>XSS: href validado vs href sin validar</h1>
      <EnlaceSeguro />
      <hr />
      <EnlaceInseguro />

      <h1>Autorización: ocultar en el cliente no protege</h1>
      <PanelAdmin />
    </div>
  );
}
