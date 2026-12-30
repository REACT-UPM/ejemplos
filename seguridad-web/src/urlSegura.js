// Devuelve la URL si es http o https, y null si es cualquier otra cosa:
// javascript:, data:, un texto que no es una URL...
//
// Se dice qué está permitido, no qué está prohibido. Una lista de prohibidos
// siempre se queda corta.
export function urlSegura(texto) {
  try {
    const url = new URL(texto);
    return ["http:", "https:"].includes(url.protocol) ? url.href : null;
  } catch {
    return null; // new URL lanza un error si el texto no es una URL
  }
}
