import Button from "react-bootstrap/Button";
import { useFavoritos } from "./FavoritosContext";

export default function BotonFavorito({ libro }) {
  const { ids, cambiarFavorito } = useFavoritos();
  const esFavorito = ids.includes(libro.id);

  return (
    <Button
      size="sm"
      variant={esFavorito ? "danger" : "outline-danger"}
      // El nombre incluye el título: si no, habría veinte botones iguales
      aria-label={`${esFavorito ? "Quitar de" : "Añadir a"} favoritos: ${libro.titulo}`}
      onClick={() => cambiarFavorito(libro.id)}
    >
      {esFavorito ? "Quitar de favoritos" : "Añadir a favoritos"}
    </Button>
  );
}
