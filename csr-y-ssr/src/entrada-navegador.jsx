import { createRoot, hydrateRoot } from "react-dom/client";
import Pagina from "./Pagina";

const root = document.getElementById("root");

// Si el servidor ha pintado la página, también ha dejado los datos que usó.
// Hacen falta los mismos: si no, React pintaría otra cosa y no cuadraría.
const datos = document.getElementById("datos");

if (datos) {
  // SSR: el HTML ya está. React lo recorre y le conecta el estado y los clics.
  hydrateRoot(root, <Pagina librosIniciales={JSON.parse(datos.textContent)} />);
} else {
  // CSR: el div está vacío. React crea todo el contenido.
  createRoot(root).render(<Pagina />);
}
