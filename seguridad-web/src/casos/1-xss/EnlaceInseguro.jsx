// MAL. La URL la ha escrito el usuario en su perfil, y la de Malo empieza por
// «javascript:», que no es una dirección: es código.
//
// Desde React 19, <a href={url}> con una URL javascript: ya no la ejecuta. Pero
// eso solo cubre los atributos que pone React. Al asignar location.href, o con
// window.open, React no interviene y el código se ejecuta.
export default function EnlaceInseguro({ url }) {
  return (
    <button onClick={() => { window.location.href = url; }}>
      Su web
    </button>
  );
}
