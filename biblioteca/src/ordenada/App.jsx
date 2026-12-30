import { BrowserRouter } from "react-router";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import SesionProvider from "./sesion/SesionProvider";
import FavoritosProvider from "./favoritos/FavoritosProvider";
import Rutas from "./Rutas";

// Fuera del componente: tiene que ser siempre la misma caché
const queryClient = new QueryClient();

// App solo monta la aplicación: qué proveedores hay y en qué orden
export default function App() {
  return (
    <BrowserRouter useTransitions={false}>
      <QueryClientProvider client={queryClient}>
        <SesionProvider>
          <FavoritosProvider>
            <Rutas />
          </FavoritosProvider>
        </SesionProvider>
      </QueryClientProvider>
    </BrowserRouter>
  );
}
