// Caso 5. Compila la aplicación y busca las dos claves del .env en dist.
// Uso: npm run buscar-clave
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { build } from "vite";

if (!existsSync(".env")) {
  console.error("Falta el fichero .env. Copia .env.example con el nombre .env y repite.");
  process.exit(1);
}

await build({ logLevel: "warn" });

// Todos los ficheros que se publicarían
const ficheros = readdirSync("dist", { recursive: true })
  .map((f) => join("dist", f))
  .filter((f) => statSync(f).isFile());

for (const clave of ["clave-inventada-CON-prefijo", "clave-inventada-SIN-prefijo"]) {
  const donde = ficheros.filter((f) => readFileSync(f, "utf8").includes(clave));
  console.log(`\n${clave}`);
  if (donde.length === 0) {
    console.log("  No está en dist.");
  }
  for (const f of donde) {
    const texto = readFileSync(f, "utf8");
    const i = texto.indexOf(clave);
    console.log(`  PUBLICADA en ${f}:`);
    console.log(`  ...${texto.slice(Math.max(0, i - 25), i + clave.length + 10)}...`);
  }
}
