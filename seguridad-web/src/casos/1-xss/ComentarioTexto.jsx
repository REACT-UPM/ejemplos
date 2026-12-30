// BIEN, y es lo normal. Entre llaves, React lo inserta como texto: las
// etiquetas se leen en pantalla y no se ejecuta nada.
//
// Fíjate en el comentario de Luis, «Si a < b…»: así también se ve bien.
export default function ComentarioTexto({ texto }) {
  return <p>{texto}</p>;
}
