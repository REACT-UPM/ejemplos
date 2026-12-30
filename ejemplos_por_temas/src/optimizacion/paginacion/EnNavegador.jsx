import Paginacion from "./Paginacion";
import { usePagina } from "./usePagina";

const LIBROS = Array.from({ length: 95 }, (_, i) => ({ id: i + 1, titulo: `Libro ${i + 1}` }));
const POR_PAGINA = 10;

// Ya tenemos todos los datos: se pinta solo un trozo
export default function EnNavegador() {
  const totalPaginas = Math.ceil(LIBROS.length / POR_PAGINA);
  const [pagina, irA] = usePagina(totalPaginas);
  const inicio = (pagina - 1) * POR_PAGINA;

  return (
    <section>
      <h2>Paginar en el navegador</h2>
      <ul>
        {LIBROS.slice(inicio, inicio + POR_PAGINA).map((l) => (
          <li key={l.id}>{l.titulo}</li>
        ))}
      </ul>
      <Paginacion pagina={pagina} totalPaginas={totalPaginas} onPagina={irA} />
    </section>
  );
}
