import { useState } from "react";

// El mismo fallo, un JSON mal escrito, sin tratar y tratado.
// Prueba los dos botones con la consola abierta y después corrige el texto:
// las claves de un JSON llevan comillas dobles.
export default function ErrorEnClic() {
  const [texto, setTexto] = useState('[{ titulo: "Nada" }]');
  const [libros, setLibros] = useState([]);
  const [error, setError] = useState(null);

  // JSON.parse lanza una excepción y nadie la captura. El error sale en la
  // consola, pero en la pantalla no pasa nada: el usuario no se entera.
  function importarSinTratar() {
    setLibros(JSON.parse(texto));
  }

  function importar() {
    setError(null);
    try {
      setLibros(JSON.parse(texto));
    } catch (err) {
      console.error(err); // el detalle técnico, para quien programa
      setError("El texto no es un JSON válido. Revísalo y vuelve a importar.");
    }
  }

  return (
    <div style={{ textAlign: "left" }}>
      <h2>Importar libros</h2>
      <label>
        Libros en JSON
        <br />
        <textarea
          rows="3"
          cols="40"
          value={texto}
          onChange={(e) => setTexto(e.target.value)}
        />
      </label>
      <p>
        <button onClick={importarSinTratar}>Importar sin tratar el error</button>{" "}
        <button onClick={importar}>Importar</button>
      </p>
      {error && <p role="alert">{error}</p>}
      <p>Libros importados: {libros.length}</p>
    </div>
  );
}
