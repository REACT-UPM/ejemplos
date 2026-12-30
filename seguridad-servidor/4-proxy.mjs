// Servidor intermedio para una API de pago (una IA, por ejemplo): guarda la clave,
// exige sesión, limita las peticiones y valida la entrada.
// Uso: npm run proxy
import express from "express";
import { rateLimit } from "express-rate-limit";

const app = express();
app.use(express.json({ limit: "10kb" }));

// Middleware: sin sesión no se pasa. Simulado con una cabecera.
function exigirSesion(req, res, next) {
  req.usuario = req.get("x-usuario");
  if (!req.usuario) return res.status(401).json({ error: "Inicia sesión" });
  next();
}

// Middleware: 5 peticiones por minuto y usuario
const limite = rateLimit({
  windowMs: 60_000,
  limit: 5,
  keyGenerator: (req) => req.usuario,
  message: { error: "Demasiadas peticiones" },
});

app.post("/api/ia", exigirSesion, limite, async (req, res) => {
  const { pregunta } = req.body ?? {};
  if (typeof pregunta !== "string" || pregunta.length === 0 || pregunta.length > 500) {
    return res.status(400).json({ error: "Pregunta no válida" });
  }
  try {
    const respuesta = await llamarIA(pregunta, process.env.CLAVE_IA);
    res.json({ respuesta });
  } catch (err) {
    console.error(err);
    res.status(502).json({ error: "Servicio no disponible" });
  }
});

// Aquí iría el fetch al proveedor, con la clave en la cabecera Authorization
async function llamarIA(pregunta, clave) {
  if (!clave) throw new Error("Falta CLAVE_IA");
  return `Respuesta simulada a: ${pregunta}`;
}

app.listen(3000, () => console.log("Servidor en http://localhost:3000"));
