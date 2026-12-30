import DOMPurify from "dompurify";

// BIEN, cuando de verdad hace falta HTML (un editor de texto, por ejemplo).
//
// DOMPurify quita todo lo que puede ejecutar código y deja lo demás. Por defecto
// admite muchas etiquetas. Aquí se dice cuáles queremos: cuantas menos, mejor.
const PERMITIDO = {
  ALLOWED_TAGS: ["b", "strong", "i", "em", "p", "br", "ul", "ol", "li", "a"],
  ALLOWED_ATTR: ["href"],
};

// El objeto { __html } se crea justo donde se limpia. Así, quien lo recibe sabe
// que ya está limpio y nadie cuela por error un texto sin limpiar.
function limpiar(html) {
  return { __html: DOMPurify.sanitize(html, PERMITIDO) };
}

export default function ComentarioLimpio({ texto }) {
  // Se limpia al pintar, lo último de todo. Si se limpia antes y después se
  // cambia el texto (por ejemplo, de Markdown a HTML), hay que limpiar otra vez.
  return <p dangerouslySetInnerHTML={limpiar(texto)} />;
}
