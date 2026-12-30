// Un JWT va firmado, no cifrado: cualquiera lo lee, pero nadie puede cambiarlo sin la clave.
// Uso: node 2-jwt.mjs
import jwt from "jsonwebtoken";

// En un proyecto real viene del .env del servidor
const CLAVE = "una-clave-larga-y-aleatoria-de-ejemplo";

const token = jwt.sign({ sub: "ana", rol: "lector" }, CLAVE, { expiresIn: "15m" });
console.log("Token:", token, "\n");

const [cabecera, datos, firma] = token.split(".");
const leer = (parte) => JSON.parse(Buffer.from(parte, "base64url"));
console.log("Leído SIN la clave:", leer(cabecera), leer(datos), "\n");

function verificar(nombre, t) {
  try {
    // algorithms: se acepta solo el nuestro, no el que diga el token
    console.log(nombre, "->", jwt.verify(t, CLAVE, { algorithms: ["HS256"] }));
  } catch (err) {
    console.log(nombre, "-> rechazado:", err.message);
  }
}

verificar("Original", token);

const trucado = Buffer.from(JSON.stringify({ ...leer(datos), rol: "admin" })).toString("base64url");
verificar("Con rol: admin", `${cabecera}.${trucado}.${firma}`);

verificar("Caducado", jwt.sign({ sub: "ana" }, CLAVE, { expiresIn: -1 }));
