import { createContext, useContext } from "react";

export const SesionContext = createContext(null);

export function useSesion() {
  const sesion = useContext(SesionContext);
  if (sesion === null) {
    throw new Error("useSesion solo se puede usar dentro de SesionProvider");
  }
  return sesion;
}
