import { useSearchParams } from "react-router";

// La página está en la URL (?pagina=3): se puede recargar, compartir y volver atrás
export function usePagina(totalPaginas) {
  const [params, setParams] = useSearchParams();

  // La URL la puede escribir cualquiera: "abc", "-1" o "999" tienen que dar algo válido
  const pedida = Number.parseInt(params.get("pagina"), 10) || 1;
  const pagina = Math.min(Math.max(pedida, 1), Math.max(totalPaginas, 1));

  function irA(nueva) {
    const nuevos = new URLSearchParams(params);
    nuevos.set("pagina", nueva);
    setParams(nuevos);
  }

  return [pagina, irA];
}
