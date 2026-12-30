// CASO 5. En el navegador no hay secretos
//
// QUÉ HACE EL ATACANTE: abre la web, mira los ficheros .js en la pestaña Sources
// y busca «clave», «key» o «token». No tiene que saltarse nada.
//
// POR QUÉ FUNCIONA: Vite sustituye import.meta.env.VITE_... por su valor al
// compilar. La clave queda escrita en el JavaScript que se publica.
//
// QUÉ LO CORRIGE: la clave se queda en el servidor, y es él quien llama a la API.
// Está en ../ejemplo_llamada_IA_con_y_sin_server.
export default function Secretos() {
  // MAL: con el prefijo VITE_, llega al navegador
  const conPrefijo = import.meta.env.VITE_CLAVE_IA;

  // Sin el prefijo, Vite no la expone. Aquí siempre es undefined.
  const sinPrefijo = import.meta.env.CLAVE_IA;

  return (
    <>
      <p>
        Antes de empezar, copia <code>.env.example</code> con el nombre{" "}
        <code>.env</code> y vuelve a arrancar <code>npm run dev</code>.
      </p>
      <pre>
        VITE_CLAVE_IA: {conPrefijo ?? "undefined"}
        {"\n"}
        CLAVE_IA: {sinPrefijo ?? "undefined"}
      </pre>
      <p>
        Ahora ejecuta <code>npm run buscar-clave</code>. Compila la aplicación y
        busca las dos claves en los ficheros que se publicarían.
      </p>
    </>
  );
}
