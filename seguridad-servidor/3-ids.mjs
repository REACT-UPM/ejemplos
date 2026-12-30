// IDs numéricos frente a uuid, y por qué ninguno sustituye a la autorización.
// Uso: node 3-ids.mjs   y en otro terminal los curl que imprime
import { randomUUID } from "node:crypto";
import express from "express";

const pedidos = [
  { id: 1, uuid: randomUUID(), usuario: "ana", total: 20 },
  { id: 2, uuid: randomUUID(), usuario: "luis", total: 35 },
];

const app = express();

// Simula la sesión: en un proyecto real sale de la cookie, no de una cabecera
app.use((req, res, next) => {
  req.usuario = req.get("x-usuario");
  next();
});

// MAL: basta con cambiar el número para ver el pedido de otro
app.get("/mal/:id", (req, res) => {
  const pedido = pedidos.find((p) => p.id === Number(req.params.id));
  if (!pedido) return res.sendStatus(404);
  res.json(pedido);
});

// BIEN: el id no se puede adivinar y, además, se comprueba de quién es
app.get("/bien/:uuid", (req, res) => {
  const pedido = pedidos.find((p) => p.uuid === req.params.uuid);
  // 404 también si es de otro: no se confirma que existe
  if (!pedido || pedido.usuario !== req.usuario) return res.sendStatus(404);
  res.json(pedido);
});

app.listen(3000, () => {
  console.log("Ana ve el pedido de Luis:");
  console.log('  curl -H "x-usuario: ana" http://localhost:3000/mal/2');
  console.log("Con uuid y comprobación, no lo ve ni aunque consiga el id:");
  console.log(`  curl -i -H "x-usuario: ana" http://localhost:3000/bien/${pedidos[1].uuid}`);
});
