import { useState } from "react";
import {
  QueryClient,
  QueryClientProvider,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { crearLectura, pedirLecturas } from "./lecturas";

// Lo mismo que 1-ConFetch.jsx, con TanStack Query.
// Compara cuántos useState hay en cada uno.

const queryClient = new QueryClient();

function Lecturas() {
  const queryClient = useQueryClient();
  const [titulo, setTitulo] = useState("");
  const [fallo, setFallo] = useState(false);

  const consulta = useQuery({ queryKey: ["lecturas"], queryFn: pedirLecturas });

  const anadir = useMutation({
    // Qué se hace. Lo que se pase a mutate llega aquí.
    mutationFn: crearLectura,
    // Si ha ido bien: la lista guardada con esta clave ya no vale, pídela otra vez.
    // Se actualizan todos los componentes que la usen, no solo este.
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["lecturas"] }),
  });

  function guardar(e) {
    e.preventDefault();
    // Vaciar el campo es cosa de este formulario: por eso va aquí y no arriba
    anadir.mutate({ titulo, fallo }, { onSuccess: () => setTitulo("") });
  }

  return (
    <main>
      <h1>Mis lecturas, con TanStack Query</h1>
      <form onSubmit={guardar}>
        <label>
          Título{" "}
          <input value={titulo} onChange={(e) => setTitulo(e.target.value)} required />
        </label>{" "}
        <button disabled={anadir.isPending}>
          {anadir.isPending ? "Guardando..." : "Añadir"}
        </button>
        {anadir.isError && <p role="alert">No se ha guardado: {anadir.error.message}</p>}
      </form>

      <label>
        <input type="checkbox" checked={fallo} onChange={(e) => setFallo(e.target.checked)} />{" "}
        Que falle el servidor
      </label>

      {consulta.isError && <p role="alert">No se ha podido cargar la lista.</p>}
      {consulta.isPending && <p role="status">Cargando...</p>}
      <ul>
        {consulta.data?.map((l) => (
          <li key={l.id}>{l.titulo}</li>
        ))}
      </ul>
    </main>
  );
}

export default function ConTanStack() {
  return (
    <QueryClientProvider client={queryClient}>
      <Lecturas />
      <ReactQueryDevtools />
    </QueryClientProvider>
  );
}
