import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Contador from "../componentes/Contador";

// Bloque 2: un componente, como lo usa una persona
describe("Contador", () => {
  test("empieza en el valor inicial", () => {
    render(<Contador inicial={3} />);
    expect(screen.getByText("Cuenta: 3")).toBeInTheDocument();
  });

  test("suma al pulsar y se puede reiniciar", async () => {
    const user = userEvent.setup();
    render(<Contador />);

    await user.click(screen.getByRole("button", { name: "Sumar" }));
    await user.click(screen.getByRole("button", { name: "Sumar" }));
    expect(screen.getByText("Cuenta: 2")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Reiniciar" }));
    expect(screen.getByText("Cuenta: 0")).toBeInTheDocument();
  });

  test("al llegar al máximo no deja sumar más", async () => {
    const user = userEvent.setup();
    render(<Contador inicial={1} max={2} />);
    const sumar = screen.getByRole("button", { name: "Sumar" });

    await user.click(sumar);
    expect(sumar).toBeDisabled();
  });
});
