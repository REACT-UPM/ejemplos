import { useState } from "react";
import { useDebounce } from "./useDebounce";
import { useFetch } from "./useFetch";
import { useLocalStorage } from "./useLocalStorage";

const API = "https://dummyjson.com/users/search";

// Composición: un hook usa el resultado de otro
export default function BuscadorUsuarios() {
  const [texto, setTexto] = useState("");
  const [compacto, setCompacto] = useLocalStorage("ejemplo.compacto", false);
  const buscado = useDebounce(texto, 500);
  const { data, loading, error } = useFetch(`${API}?limit=10&q=${encodeURIComponent(buscado)}`);

  return (
    <section>
      <h2>useDebounce + useFetch + useLocalStorage</h2>
      <label>
        Buscar usuario <input value={texto} onChange={(e) => setTexto(e.target.value)} />
      </label>{" "}
      <label>
        <input
          type="checkbox"
          checked={compacto}
          onChange={(e) => setCompacto(e.target.checked)}
        />{" "}
        Vista compacta
      </label>
      {loading && <p>Cargando...</p>}
      {error && <p role="alert">No se han podido cargar los usuarios.</p>}
      <ul>
        {data?.users.map((u) => (
          <li key={u.id}>
            {u.firstName} {u.lastName}
            {!compacto && ` (${u.email})`}
          </li>
        ))}
      </ul>
    </section>
  );
}
