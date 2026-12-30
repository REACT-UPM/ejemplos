import { useState } from "react";

// Devuelve un objeto con un mensaje por cada campo que está mal.
// Si no hay ningún fallo, devuelve un objeto vacío.
function validar({ titulo, año, correo }) {
  const errores = {};
  if (!titulo.trim()) {
    errores.titulo = "Escribe el título.";
  }
  const n = Number(año);
  const actual = new Date().getFullYear();
  if (!Number.isInteger(n) || n < 1450 || n > actual) {
    errores.año = `Escribe un año entre 1450 y ${actual}.`;
  }
  if (!correo.includes("@")) {
    errores.correo = "Escribe un correo con @, como ana@example.com.";
  }
  return errores;
}

// Un campo con su etiqueta y, debajo, su mensaje de error.
// aria-invalid y aria-describedby hacen que el lector de pantalla lo anuncie.
function Campo({ nombre, etiqueta, error }) {
  return (
    <p>
      <label htmlFor={nombre}>{etiqueta}</label>
      <br />
      <input
        id={nombre}
        name={nombre}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${nombre}-error` : undefined}
      />
      {error && (
        <span id={`${nombre}-error`} style={{ color: "#c0392b" }}>
          {" "}
          {error}
        </span>
      )}
    </p>
  );
}

export default function ValidarFormulario() {
  const [errores, setErrores] = useState({});
  const [guardado, setGuardado] = useState(null);

  // Se usa onSubmit y no action porque React vacía el formulario al terminar
  // una action, y aquí hay que conservar lo escrito para poder corregirlo.
  function enviar(e) {
    e.preventDefault();
    setGuardado(null);
    const datos = Object.fromEntries(new FormData(e.target));
    const fallos = validar(datos);
    setErrores(fallos);

    const primero = Object.keys(fallos)[0];
    if (primero) {
      e.target.elements[primero].focus();
      return;
    }
    // Aquí se enviaría al servidor, que tiene que volver a validarlo
    setGuardado(datos.titulo);
  }

  return (
    <div style={{ textAlign: "left" }}>
      <h2>Donar un libro</h2>
      <form onSubmit={enviar} noValidate>
        <Campo nombre="titulo" etiqueta="Título" error={errores.titulo} />
        <Campo nombre="año" etiqueta="Año" error={errores.año} />
        <Campo nombre="correo" etiqueta="Tu correo" error={errores.correo} />
        <button>Enviar</button>
      </form>
      {guardado && <p role="status">Gracias. Hemos recibido «{guardado}».</p>}
    </div>
  );
}
