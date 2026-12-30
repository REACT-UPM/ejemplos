import { useLocalStorage } from "../hooks/useLocalStorage";
import { FavoritosContext } from "./FavoritosContext";

// Solo se guardan los id. El título y el autor ya los tiene el servidor:
// una copia aquí se quedaría antigua.
export default function FavoritosProvider({ children }) {
  const [ids, setIds] = useLocalStorage("biblioteca.favoritos", []);

  function cambiarFavorito(id) {
    setIds((actuales) =>
      actuales.includes(id) ? actuales.filter((i) => i !== id) : [...actuales, id]
    );
  }

  return <FavoritosContext value={{ ids, cambiarFavorito }}>{children}</FavoritosContext>;
}
