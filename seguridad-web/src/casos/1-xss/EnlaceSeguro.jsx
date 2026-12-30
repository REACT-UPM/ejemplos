import { urlSegura } from "../../urlSegura.js";

// BIEN. Se comprueba la URL y se usa un enlace de verdad, que además funciona
// con el teclado, con el botón derecho y con un lector de pantalla.
export default function EnlaceSeguro({ url }) {
  const segura = urlSegura(url);
  if (!segura) return <em>(enlace no válido)</em>;
  return <a href={segura}>Su web</a>;
}
