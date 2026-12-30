// Cómo se guarda una contraseña en la base de datos: nunca la contraseña, sino su hash.
// Solo usa node:crypto, sin instalar nada.  Uso: node 1-contrasenas.mjs
import { createHash, randomBytes, scrypt, timingSafeEqual } from "node:crypto";
import { promisify } from "node:util";

const scryptAsync = promisify(scrypt);
// Coste de scrypt: usa 128 MB de memoria en cada cálculo
const COSTE = { N: 2 ** 17, r: 8, p: 1, maxmem: 256 * 1024 * 1024 };

async function crearHash(contrasena) {
  // La salt es aleatoria y distinta para cada usuario. No es secreta: se guarda al lado.
  const salt = randomBytes(16);
  const hash = await scryptAsync(contrasena, salt, 32, COSTE);
  return `${salt.toString("hex")}:${hash.toString("hex")}`;
}

async function comprobar(contrasena, guardado) {
  const [salt, hash] = guardado.split(":").map((x) => Buffer.from(x, "hex"));
  const calculado = await scryptAsync(contrasena, salt, 32, COSTE);
  // Compara siempre en el mismo tiempo: no da pistas de cuánto se ha acertado
  return timingSafeEqual(hash, calculado);
}

const sha256 = (texto) => createHash("sha256").update(texto).digest("hex");

console.log("MAL: SHA-256 sin salt. Ana y Luis usan la misma contraseña, y se nota:");
console.log("  ana ", sha256("123456"));
console.log("  luis", sha256("123456"));

let inicio = performance.now();
for (let i = 0; i < 100_000; i++) sha256(`intento${i}`);
const porSegundo = Math.round(100_000 / ((performance.now() - inicio) / 1000));
console.log(`  Este ordenador prueba unas ${porSegundo.toLocaleString("es")} contraseñas por segundo.\n`);

console.log("BIEN: scrypt con salt. Misma contraseña, hashes distintos:");
inicio = performance.now();
const ana = await crearHash("123456");
const ms = performance.now() - inicio;
const luis = await crearHash("123456");
console.log("  ana ", ana);
console.log("  luis", luis);
console.log(`  Cada intento cuesta unos ${Math.round(ms)} ms.\n`);

console.log("¿Entra Ana con 123456?", await comprobar("123456", ana));
console.log("¿Entra Ana con 654321?", await comprobar("654321", ana));
