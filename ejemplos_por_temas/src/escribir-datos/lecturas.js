// Las cuatro operaciones con fetch. Las usan los tres ejemplos de esta carpeta.
// Leer solo necesita la URL. Para escribir hay que decir tres cosas más:
//   method   qué se quiere hacer
//   headers  en qué formato va lo que se envía
//   body     lo que se envía, convertido en texto

async function pedir(url, opciones) {
  const res = await fetch(url, opciones);
  // Igual que al leer: un 400 o un 500 no lanzan nada, hay que mirarlo
  if (!res.ok) throw new Error(`El servidor ha respondido ${res.status}`);
  // 204 quiere decir «hecho, no tengo nada que contarte»: no hay JSON que leer
  return res.status === 204 ? null : res.json();
}

const JSON_UTF8 = { "Content-Type": "application/json" };

// fallo es solo para la demostración: pide al servidor que conteste con un 500
const conFallo = (url, fallo) => (fallo ? `${url}?fallo=1` : url);

export function pedirLecturas() {
  return pedir("/lecturas");
}

export function crearLectura({ titulo, fallo }) {
  return pedir(conFallo("/lecturas", fallo), {
    method: "POST",
    headers: JSON_UTF8,
    body: JSON.stringify({ titulo }),
  });
}

// PATCH: solo lo que cambia. Con PUT habría que enviar el libro entero.
export function marcarLeido({ id, leido, fallo }) {
  return pedir(conFallo(`/lecturas/${id}`, fallo), {
    method: "PATCH",
    headers: JSON_UTF8,
    body: JSON.stringify({ leido }),
  });
}

// Para borrar basta con la URL: no hay cuerpo ni, por tanto, Content-Type
export function borrarLectura({ id, fallo }) {
  return pedir(conFallo(`/lecturas/${id}`, fallo), { method: "DELETE" });
}
