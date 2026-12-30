// El único fetch de la aplicación. Lo que haya que hacer en todas las
// peticiones (mirar res.ok, añadir una cabecera...) se hace aquí una vez.
export async function pedir(url, opciones) {
  const res = await fetch(url, opciones);
  if (!res.ok) {
    throw new Error(`El servidor ha respondido ${res.status}`);
  }
  return res.json();
}
