import reducer, {
  cargarTareas,
  tareaAlternada,
  tareaBorrada,
  tareaCreada,
} from "./tareasSlice";
import { selectVisibles } from "./selectores";

const estado = {
  lista: [
    { id: "1", texto: "Aprender React", hecha: true },
    { id: "2", texto: "Aprender Redux", hecha: false },
  ],
  carga: "lista",
  error: null,
};

// Un reducer es una función pura: se prueba sin React y sin store
test("crea una tarea pendiente", () => {
  const nuevo = reducer(estado, tareaCreada("Comprar pan"));
  expect(nuevo.lista).toHaveLength(3);
  expect(nuevo.lista[2]).toMatchObject({ texto: "Comprar pan", hecha: false });
});

test("alterna solo la tarea indicada y no modifica el estado anterior", () => {
  const nuevo = reducer(estado, tareaAlternada("2"));
  expect(nuevo.lista.map((t) => t.hecha)).toEqual([true, true]);
  expect(estado.lista[1].hecha).toBe(false);
  // Lo que no cambia sigue siendo el mismo objeto
  expect(nuevo.lista[0]).toBe(estado.lista[0]);
});

test("borra una tarea", () => {
  const nuevo = reducer(estado, tareaBorrada("1"));
  expect(nuevo.lista.map((t) => t.id)).toEqual(["2"]);
});

test("guarda el mensaje si la carga falla", () => {
  const accion = { type: cargarTareas.rejected.type, error: { message: "Error 500" } };
  expect(reducer(estado, accion)).toMatchObject({ carga: "error", error: "Error 500" });
});

test("el selector filtra y devuelve el mismo array si nada cambia", () => {
  const state = { tareas: estado, filtro: "pendientes" };
  expect(selectVisibles(state).map((t) => t.id)).toEqual(["2"]);
  expect(selectVisibles({ ...state })).toBe(selectVisibles(state));
});
