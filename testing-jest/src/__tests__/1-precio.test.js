import { precioConIva } from "../precio";

// Bloque 1: una función normal, sin React
describe("precioConIva", () => {
  test("aplica el 21 % por defecto", () => {
    expect(precioConIva(100)).toBe(121);
  });

  test.each([
    [10, 4, 10.4],
    [19.99, 21, 24.19],
    [0, 21, 0],
  ])("%d con un %d %% de IVA son %d", (base, iva, esperado) => {
    expect(precioConIva(base, iva)).toBe(esperado);
  });

  test("rechaza los precios negativos", () => {
    // Se pasa una función: si se llamara aquí, el error saldría antes de expect
    expect(() => precioConIva(-1)).toThrow("negativo");
  });
});
