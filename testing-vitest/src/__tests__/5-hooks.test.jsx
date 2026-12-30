import { act, renderHook } from "@testing-library/react";
import { useDebounce } from "../hooks/useDebounce";
import { useLocalStorage } from "../hooks/useLocalStorage";

// Bloque 4: un hook no se puede llamar fuera de un componente. renderHook pone uno.
describe("useLocalStorage", () => {
  beforeEach(() => localStorage.clear());

  test("guarda el valor y lo recupera al volver a montar", () => {
    const { result, unmount } = renderHook(() => useLocalStorage("tema", "claro"));
    expect(result.current[0]).toBe("claro");

    act(() => result.current[1]("oscuro"));
    expect(result.current[0]).toBe("oscuro");
    unmount();

    const segundo = renderHook(() => useLocalStorage("tema", "claro"));
    expect(segundo.result.current[0]).toBe("oscuro");
  });

  test("si lo guardado está roto, usa el valor inicial", () => {
    localStorage.setItem("tema", "{roto");
    const { result } = renderHook(() => useLocalStorage("tema", "claro"));
    expect(result.current[0]).toBe("claro");
  });
});

describe("useDebounce", () => {
  // Reloj simulado: el test no espera medio segundo de verdad
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => vi.useRealTimers());

  test("solo cambia cuando pasa el tiempo sin cambios", () => {
    const { result, rerender } = renderHook(({ v }) => useDebounce(v, 500), {
      initialProps: { v: "" },
    });

    rerender({ v: "a" });
    act(() => vi.advanceTimersByTime(300));
    rerender({ v: "an" });
    act(() => vi.advanceTimersByTime(300));
    expect(result.current).toBe("");

    act(() => vi.advanceTimersByTime(200));
    expect(result.current).toBe("an");
  });
});
