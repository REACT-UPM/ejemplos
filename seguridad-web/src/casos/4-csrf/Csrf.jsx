import { useState } from "react";
import { pedir } from "../../pedir.js";

// CASO 4. CSRF
//
// QUÉ HACE EL ATACANTE: consigue que Ana abra su página, http://127.0.0.1:4100/premio.
// El botón «Reclamar premio» es un formulario que envía una transferencia a
// nuestro servidor. El código está en atacante/index.js.
//
// POR QUÉ FUNCIONA: el navegador añade la cookie de Ana porque la petición va a
// nuestro servidor, aunque salga de otra web. El atacante no lee la respuesta
// (se lo impide la Same-Origin Policy), pero no la necesita: el dinero ya ha salido.
//
// QUÉ LO CORRIGE: que el servidor compruebe de dónde viene la petición, no
// cambiar datos con GET y usar SameSite=Lax. Está en servidor/4-csrf.js.
//
// HttpOnly no ayuda aquí: nadie está leyendo la cookie, solo se está usando.
export default function Csrf() {
  const [yo, setYo] = useState(null);
  const [mensaje, setMensaje] = useState("");

  async function verSaldo() {
    const { ok, datos } = await pedir("/api/yo");
    setYo(ok ? datos : null);
    if (!ok) setMensaje(datos.error);
  }

  async function entrar(sameSite) {
    await pedir("/api/login", { method: "POST", json: { usuario: "ana", sameSite } });
    setMensaje(`Cookie de Ana con SameSite=${sameSite}`);
    verSaldo();
  }

  // La forma legítima de transferir. Funciona porque sale de nuestra web.
  async function transferir() {
    const { datos } = await pedir("/api/bien/transferir", {
      method: "POST",
      json: { para: "luis", importe: 50 },
    });
    setMensaje(datos.mensaje ?? datos.error);
    verSaldo();
  }

  return (
    <>
      <ol>
        <li>Entra como Ana con uno de los dos tipos de cookie.</li>
        <li>
          Abre{" "}
          <a href="http://127.0.0.1:4100/premio" target="_blank" rel="noreferrer">
            la web del atacante
          </a>{" "}
          y prueba los tres ataques.
        </li>
        <li>Vuelve aquí y actualiza el saldo.</li>
      </ol>
      <button onClick={() => entrar("none")}>Entrar con SameSite=None</button>{" "}
      <button onClick={() => entrar("lax")}>Entrar con SameSite=Lax</button>
      <p>{mensaje}</p>
      {yo && (
        <>
          <p>
            Saldo de {yo.nombre}: <strong>{yo.saldo} €</strong>
          </p>
          <button onClick={verSaldo}>Actualizar el saldo</button>{" "}
          <button onClick={transferir}>Enviar 50 € a Luis</button>
        </>
      )}
    </>
  );
}
