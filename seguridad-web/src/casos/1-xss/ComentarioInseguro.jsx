// MAL. El texto lo ha escrito un usuario y se mete en la página como HTML.
//
// Suele llegar aquí con buena intención: alguien quería que se vieran las
// negritas del comentario de Eva. Y se ven. También se ejecuta el onerror de
// la imagen de Malo.
export default function ComentarioInseguro({ texto }) {
  return <p dangerouslySetInnerHTML={{ __html: texto }} />;
}
