export function precioConIva(base, iva = 21) {
  if (base < 0) throw new Error("El precio no puede ser negativo");
  return Math.round(base * (100 + iva)) / 100;
}
