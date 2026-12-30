import { useQuery } from "@tanstack/react-query";
import { pedirLibros } from "../api/libros";

// Lo usan el catálogo, la ficha y los favoritos. Es una sola petición:
// TanStack Query guarda la respuesta con la clave ["libros"].
export function useLibros() {
  return useQuery({ queryKey: ["libros"], queryFn: pedirLibros });
}
