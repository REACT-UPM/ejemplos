import { useNavigate } from "react-router";
import FormularioLibro from "../componentes/FormularioLibro";
import { useAnadirLibro } from "../hooks/useAnadirLibro";

// La página une las piezas: el formulario, el hook y a dónde se va después
export default function NuevoLibro() {
  const navigate = useNavigate();
  const anadir = useAnadirLibro();

  function guardar(libro) {
    anadir.mutate(libro, {
      // El catálogo volverá a pedir la lista: el hook ya la ha invalidado
      onSuccess: () => navigate("/"),
    });
  }

  return (
    <>
      <title>Nuevo libro | Biblioteca</title>
      <h1>Nuevo libro</h1>
      <FormularioLibro onGuardar={guardar} guardando={anadir.isPending} error={anadir.error} />
    </>
  );
}
