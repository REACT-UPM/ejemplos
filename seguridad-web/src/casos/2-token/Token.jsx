import ConLocalStorage from "./ConLocalStorage.jsx";
import ConCookie from "./ConCookie.jsx";

// CASO 2. Robo de la sesión
//
// QUÉ HACE EL ATACANTE: aprovecha un XSS como el del caso 1. En vez de un
// alert, su código busca la sesión y la manda a su servidor. Está escrito en
// servidor/1-xss.js, en la constante ROBO.
//
// POR QUÉ FUNCIONA: localStorage lo puede leer cualquier JavaScript de la
// página, también el que ha colado Malo.
//
// QUÉ LO CORRIGE: no tener XSS. La cookie HttpOnly limita el daño: el código no
// puede leer el token, aunque sí puede hacer peticiones mientras la página está
// abierta. Míralo en el botín: los datos de Ana salen en los dos casos.
export default function Token() {
  return (
    <>
      <ol>
        <li>Entra como Ana en una de las dos versiones.</li>
        <li>Pulsa «Ver los comentarios». Los dos lados tienen el mismo XSS.</li>
        <li>
          Mira qué ha recibido el atacante en{" "}
          <a href="http://127.0.0.1:4100/botin">http://127.0.0.1:4100/botin</a>
        </li>
      </ol>
      <div className="columnas">
        <ConLocalStorage />
        <ConCookie />
      </div>
    </>
  );
}
