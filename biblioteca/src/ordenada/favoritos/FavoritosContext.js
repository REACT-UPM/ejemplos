import { createContext, useContext } from "react";

export const FavoritosContext = createContext(null);

export function useFavoritos() {
  const favoritos = useContext(FavoritosContext);
  if (favoritos === null) {
    throw new Error("useFavoritos solo se puede usar dentro de FavoritosProvider");
  }
  return favoritos;
}
