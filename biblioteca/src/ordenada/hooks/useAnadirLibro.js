import { useMutation, useQueryClient } from "@tanstack/react-query";
import { crearLibro } from "../api/libros";

// Guarda un libro y avisa de que la lista que teníamos ya no vale
export function useAnadirLibro() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: crearLibro,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["libros"] }),
  });
}
