import { useQuery } from "@tanstack/react-query";
import { buscarEnOpenLibrary } from "../api/openLibrary";

export function useBusquedaOpenLibrary(texto) {
  return useQuery({
    queryKey: ["open-library", texto],
    queryFn: () => buscarEnOpenLibrary(texto),
    enabled: texto !== "", // sin texto no se pide nada
    retry: false, // si falla, que se vea: ya hay un botón para repetir
  });
}
