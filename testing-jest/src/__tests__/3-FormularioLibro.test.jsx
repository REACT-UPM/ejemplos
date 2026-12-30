import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import FormularioLibro from "../componentes/FormularioLibro";

// Bloque 2: formularios y callbacks
describe("FormularioLibro", () => {
  test("entrega el título sin espacios sobrantes", async () => {
    const user = userEvent.setup();
    const onGuardar = jest.fn();
    render(<FormularioLibro onGuardar={onGuardar} />);

    await user.type(screen.getByLabelText("Título"), "  Dune ");
    await user.click(screen.getByRole("button", { name: "Guardar" }));

    expect(onGuardar).toHaveBeenCalledTimes(1);
    expect(onGuardar).toHaveBeenCalledWith({ titulo: "Dune" });
  });

  test("sin título avisa y no guarda", async () => {
    const user = userEvent.setup();
    const onGuardar = jest.fn();
    render(<FormularioLibro onGuardar={onGuardar} />);

    await user.click(screen.getByRole("button", { name: "Guardar" }));

    expect(await screen.findByRole("alert")).toHaveTextContent("Escribe un título");
    expect(onGuardar).not.toHaveBeenCalled();
  });
});
