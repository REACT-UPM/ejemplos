import { useState } from "react";
import {
  QueryClient,
  QueryClientProvider,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import { borrarLectura, marcarLeido, pedirLecturas } from "./lecturas";

// ACTUALIZACIÓN OPTIMISTA
// El servidor tarda un segundo. La casilla «leído» no espera: cambia al momento,
// como si ya hubiera ido bien. Si va mal, vuelve a como estaba y se avisa.
//
// Borrar sí espera. Enseñar que algo se ha borrado y que después reaparezca es
// peor que esperar un segundo.
//
// Prueba esto:
//   1. Marca un libro: cambia sin esperar.
//   2. Activa «Que falle el servidor» y marca otro: cambia y al segundo se deshace.
//   3. Borra uno: el botón espera la respuesta.

const queryClient = new QueryClient();
const CLAVE = ["lecturas"];

function useMarcarLeido() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: marcarLeido,

    // 1. Antes de que salga la petición
    onMutate: async ({ id, leido }) => {
      // Si se está pidiendo la lista, se cancela: al llegar pisaría el cambio
      await queryClient.cancelQueries({ queryKey: CLAVE });
      // Una copia de cómo estaba, por si hay que volver
      const anterior = queryClient.getQueryData(CLAVE);
      // Se cambia la caché: la pantalla se repinta ya
      queryClient.setQueryData(CLAVE, (lista) =>
        lista?.map((l) => (l.id === id ? { ...l, leido } : l))
      );
      // Lo que se devuelve aquí llega a onError
      return { anterior };
    },

    // 2. Si falla: vuelta atrás. El tercer argumento es lo que devolvió onMutate
    onError: (error, variables, resultado) => {
      queryClient.setQueryData(CLAVE, resultado.anterior);
    },

    // 3. Haya ido bien o mal: se pide la lista, y manda lo que diga el servidor
    onSettled: () => queryClient.invalidateQueries({ queryKey: CLAVE }),
  });
}

function useBorrar() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: borrarLectura,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: CLAVE }),
  });
}

function Lecturas() {
  const [fallo, setFallo] = useState(false);
  const { data: lecturas, isPending, isError } = useQuery({
    queryKey: CLAVE,
    queryFn: pedirLecturas,
  });
  const marcar = useMarcarLeido();
  const borrar = useBorrar();

  if (isPending) return <p role="status">Cargando...</p>;
  if (isError) return <p role="alert">No se ha podido cargar la lista.</p>;

  return (
    <main>
      <h1>Mis lecturas, sin esperar</h1>
      <label>
        <input type="checkbox" checked={fallo} onChange={(e) => setFallo(e.target.checked)} />{" "}
        Que falle el servidor
      </label>

      {/* Sin este aviso, el usuario vería cambiar la casilla sola y no sabría por qué */}
      {marcar.isError && <p role="alert">No se ha guardado el cambio. Vuelve a intentarlo.</p>}
      {borrar.isError && <p role="alert">No se ha borrado.</p>}

      <ul>
        {lecturas.map((l) => (
          <li key={l.id}>
            <label>
              <input
                type="checkbox"
                checked={l.leido}
                onChange={(e) => marcar.mutate({ id: l.id, leido: e.target.checked, fallo })}
              />{" "}
              {l.titulo}
            </label>{" "}
            <button
              aria-label={`Borrar ${l.titulo}`}
              disabled={borrar.isPending}
              onClick={() => borrar.mutate({ id: l.id, fallo })}
            >
              {borrar.isPending && borrar.variables.id === l.id ? "Borrando..." : "Borrar"}
            </button>
          </li>
        ))}
      </ul>
    </main>
  );
}

export default function Optimista() {
  return (
    <QueryClientProvider client={queryClient}>
      <Lecturas />
    </QueryClientProvider>
  );
}
