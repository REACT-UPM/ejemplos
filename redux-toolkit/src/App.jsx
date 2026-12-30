import Filtros from "./componentes/Filtros";
import ListaTareas from "./componentes/ListaTareas";
import NuevaTarea from "./componentes/NuevaTarea";

// Ningún componente recibe props: cada uno lee del store lo que necesita
export default function App() {
  return (
    <main>
      <h1>Tareas</h1>
      <NuevaTarea />
      <Filtros />
      <ListaTareas />
    </main>
  );
}
