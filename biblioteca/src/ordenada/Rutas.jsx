import { Route, Routes } from "react-router";
import Layout from "./componentes/Layout";
import RutaProtegida from "./sesion/RutaProtegida";
import Catalogo from "./paginas/Catalogo";
import FichaLibro from "./paginas/FichaLibro";
import Favoritos from "./paginas/Favoritos";
import Explorar from "./paginas/Explorar";
import NuevoLibro from "./paginas/NuevoLibro";
import Entrar from "./paginas/Entrar";
import NoEncontrada from "./paginas/NoEncontrada";

// El índice de la aplicación: qué página se ve en cada dirección
export default function Rutas() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Catalogo />} />
        <Route path="libros/:id" element={<FichaLibro />} />
        <Route path="favoritos" element={<Favoritos />} />
        <Route path="explorar" element={<Explorar />} />
        <Route path="entrar" element={<Entrar />} />

        {/* Lo que cuelga de aquí necesita sesión */}
        <Route element={<RutaProtegida />}>
          <Route path="nuevo" element={<NuevoLibro />} />
        </Route>

        <Route path="*" element={<NoEncontrada />} />
      </Route>
    </Routes>
  );
}
