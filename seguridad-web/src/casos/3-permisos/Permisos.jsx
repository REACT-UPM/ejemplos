import { useState } from "react";
import { pedir } from "../../pedir.js";
import ListaUsuarios from "./ListaUsuarios.jsx";

// CASO 3. Ocultar un botón no es autorizar
//
// QUÉ HACE EL ATACANTE: Ana es lectora y no ve el botón de borrar. Pero la
// petición que hace ese botón se puede enviar desde la consola o con curl.
//
// POR QUÉ FUNCIONA: la única comprobación está en el componente, y el
// componente se ejecuta en su ordenador.
//
// QUÉ LO CORRIGE: que el servidor compruebe el rol en cada petición. El botón se
// oculta igual, pero por comodidad.
//
// Las dos listas son el mismo componente. Lo que cambia está en
// servidor/3-permisos.js.
export default function Permisos() {
  const [yo, setYo] = useState(null);

  async function entrar(usuario) {
    await pedir("/api/login", { method: "POST", json: { usuario } });
    const { ok, datos } = await pedir("/api/yo");
    setYo(ok ? datos : null);
  }

  return (
    <>
      <p>
        Entra como Ana y prueba «Borrar sin el botón» en los dos lados. Después
        entra como Luis, que sí es administrador.
      </p>
      <button onClick={() => entrar("ana")}>Entrar como Ana (lectora)</button>{" "}
      <button onClick={() => entrar("luis")}>Entrar como Luis (admin)</button>
      {yo && (
        <>
          <p>Hola, {yo.nombre}. Tu rol es {yo.rol}.</p>
          {/* La key vacía las listas al cambiar de usuario */}
          <div className="columnas" key={yo.id}>
            <ListaUsuarios api="mal" yo={yo} />
            <ListaUsuarios api="bien" yo={yo} />
          </div>
        </>
      )}
    </>
  );
}
