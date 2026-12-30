import { useContext } from "react";
import { SesionContext } from "./SesionContext";

export function useSesion() {
  const sesion = useContext(SesionContext);
  if (sesion === null) {
    throw new Error("useSesion solo se puede usar dentro de SesionProvider");
  }
  return sesion;
}
