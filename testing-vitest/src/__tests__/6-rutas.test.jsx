import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router";
import App from "../App";
import SesionProvider from "../sesion/SesionProvider";

// Bloque 5: la aplicación con sus proveedores. MemoryRouter no necesita navegador.
function renderApp(ruta) {
  return render(
    <MemoryRouter initialEntries={[ruta]}>
      <SesionProvider>
        <App />
      </SesionProvider>
    </MemoryRouter>
  );
}

describe("ruta protegida", () => {
  test("sin sesión, /perfil lleva al login", () => {
    renderApp("/perfil");
    expect(screen.getByRole("button", { name: "Entrar" })).toBeInTheDocument();
    expect(screen.queryByRole("heading", { name: /perfil/i })).not.toBeInTheDocument();
  });

  test("al entrar vuelve a /perfil, y al salir deja de verse", async () => {
    const user = userEvent.setup();
    renderApp("/perfil");

    await user.type(screen.getByLabelText("Nombre"), "Ana");
    await user.click(screen.getByRole("button", { name: "Entrar" }));
    expect(await screen.findByRole("heading", { name: "Perfil de Ana" })).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Salir" }));
    expect(screen.queryByRole("heading", { name: "Perfil de Ana" })).not.toBeInTheDocument();
  });
});
