// fetch con lo que se repite en todos los casos. Devuelve siempre el estado y
// los datos, sin lanzar un error con 401 o 403: aquí interesa ver qué contesta
// el servidor.
export async function pedir(url, { json, ...opciones } = {}) {
  if (json) {
    opciones.body = JSON.stringify(json);
    opciones.headers = { "Content-Type": "application/json", ...opciones.headers };
  }
  try {
    const res = await fetch(url, opciones);
    const datos = await res.json().catch(() => ({}));
    return { ok: res.ok, estado: res.status, datos };
  } catch {
    return { ok: false, estado: 0, datos: { error: "Sin respuesta. ¿Está arrancado npm run servidor?" } };
  }
}
