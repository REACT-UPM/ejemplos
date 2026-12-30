import { useState } from "react";
import { useFetch } from "../../custom-hooks/useFetch";
import Paginacion from "./Paginacion";

const POR_PAGINA = 10;

// El servidor envía solo la página pedida y el total
export default function EnServidor() {
  const [pagina, setPagina] = useState(1);
  const skip = (pagina - 1) * POR_PAGINA;
  const { data, loading, error } = useFetch(
    `https://dummyjson.com/users?limit=${POR_PAGINA}&skip=${skip}`
  );

  if (error) return <p role="alert">No se han podido cargar los usuarios.</p>;
  if (!data) return <p role="status">Cargando...</p>;

  return (
    // Mientras llega la página nueva se deja la anterior, atenuada
    <section aria-busy={loading} style={{ opacity: loading ? 0.5 : 1 }}>
      <h2>Paginar en el servidor</h2>
      <ul>
        {data.users.map((u) => (
          <li key={u.id}>{u.firstName}</li>
        ))}
      </ul>
      <Paginacion
        pagina={pagina}
        totalPaginas={Math.ceil(data.total / POR_PAGINA)}
        onPagina={setPagina}
      />
    </section>
  );
}
