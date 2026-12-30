import { useEffect, useRef, useState } from "react";

// 🔴 INSEGURO: usar directamente en `href` lo que escribió el usuario.
// Si el valor empieza por "javascript:", el navegador lo interpreta
// como código y lo ejecuta al hacer click en el enlace. No hace falta
// ningún <script>: basta con un href. (React 18 y anteriores no lo
// impedían; React 19 sí -- ver la nota de abajo.)
//
// Pruébalo: escribe esto en el cuadro y pulsa "Guardar enlace":
//   javascript:alert(document.cookie)
// Haz click en el enlace "Su web" que aparece debajo -- el alert()
// salta.
//
// ⚠️ Nota: desde React 19, si pones href={"javascript:..."} React lo
// sustituye por una URL que lanza un error ("React has blocked a
// javascript: URL..."). Para que la demo funcione, aquí se esquiva esa
// protección escribiendo el atributo directamente en el DOM con un ref
// (setAttribute), por donde React no pasa. Es MALA PRÁCTICA a propósito:
// cualquier código que toque el DOM a mano (refs, librerías externas,
// innerHTML...) pierde las protecciones de React.
export default function EnlaceInseguro() {
  const [url, setUrl] = useState("");
  const [guardada, setGuardada] = useState(null);
  const enlaceRef = useRef(null);

  // 👈 setAttribute escribe el href directamente en el DOM, saltándose
  // el bloqueo de React para URLs "javascript:".
  useEffect(() => {
    if (enlaceRef.current) enlaceRef.current.setAttribute("href", guardada);
  }, [guardada]);

  function guardar() {
    if (!url.trim()) return;
    setGuardada(url);
  }

  return (
    <div>
      <h2>🔴 Inseguro (href sin validar)</h2>
      <p>Texto a copiar: javascript:alert(document.cookie)</p>
      <input
        value={url}
        onChange={(e) => setUrl(e.target.value)}
        placeholder="Prueba: javascript:alert(document.cookie)"
        style={{ width: "100%" }}
      />
      <button onClick={guardar}>Guardar enlace</button>
      {guardada && (
        <p>
          {/* 👈 el href lo pone el useEffect: lo que sea que haya escrito el usuario, tal cual */}
          <a ref={enlaceRef}>Su web</a>
        </p>
      )}
    </div>
  );
}
