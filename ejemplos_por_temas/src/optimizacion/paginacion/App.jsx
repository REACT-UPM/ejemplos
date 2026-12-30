import { BrowserRouter } from "react-router";
import EnNavegador from "./EnNavegador";
import EnServidor from "./EnServidor";

// EnServidor usa el useFetch de la carpeta custom-hooks
export default function App() {
  return (
    <BrowserRouter>
      <EnNavegador />
      <EnServidor />
    </BrowserRouter>
  );
}
