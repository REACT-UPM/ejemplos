import { renderToString } from "react-dom/server";
import Pagina from "./Pagina";

// Lo que ejecuta Node: el mismo componente, convertido en texto.
// No hay DOM, ni window, ni clics. Solo sale HTML.
export function pintar(libros) {
  return renderToString(<Pagina librosIniciales={libros} />);
}
