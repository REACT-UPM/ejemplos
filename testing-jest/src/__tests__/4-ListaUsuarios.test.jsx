import { render, screen } from "@testing-library/react";
import ListaUsuarios from "../componentes/ListaUsuarios";

// Bloque 3: la API se simula. El test no depende de la red ni de un servidor.
const fetchOriginal = globalThis.fetch;

beforeEach(() => {
  globalThis.fetch = jest.fn();
});

afterEach(() => {
  globalThis.fetch = fetchOriginal;
});

describe("ListaUsuarios", () => {
  test("pasa de cargando a la lista", async () => {
    fetch.mockResolvedValue({
      ok: true,
      json: async () => ({ users: [{ id: 1, firstName: "Ana" }, { id: 2, firstName: "Luis" }] }),
    });
    render(<ListaUsuarios />);

    expect(screen.getByRole("status")).toHaveTextContent("Cargando");
    // findBy espera a que aparezca; getBy fallaría porque aún no está
    expect(await screen.findByText("Ana")).toBeInTheDocument();
    expect(screen.getAllByRole("listitem")).toHaveLength(2);
    expect(screen.queryByRole("status")).not.toBeInTheDocument();
  });

  test("si el servidor responde con un 500, avisa", async () => {
    fetch.mockResolvedValue({
      ok: false,
      status: 500,
      json: async () => ({ message: "Error interno" }),
    });
    render(<ListaUsuarios />);
    expect(await screen.findByRole("alert")).toBeInTheDocument();
  });

  test("si no hay red, avisa", async () => {
    fetch.mockRejectedValue(new TypeError("Failed to fetch"));
    render(<ListaUsuarios />);
    expect(await screen.findByRole("alert")).toBeInTheDocument();
  });
});
