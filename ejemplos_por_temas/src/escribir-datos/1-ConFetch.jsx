import { useEffect, useState } from "react";
import { crearLectura, pedirLecturas } from "./lecturas";

// Escribir datos a mano, con fetch y useState.
//
// Prueba esto con la pestaña Network abierta:
//   1. Añade un libro. Hay dos peticiones: el POST y el GET que refresca la lista.
//   2. Pulsa dos veces seguidas en Añadir: solo sale un POST.
//   3. Marca «Que falle el servidor» y añade otro. Sale el error y el título
//      sigue escrito, para poder reintentar.
//   4. Comenta la línea de setVersion y añade otro: se guarda, pero no se ve.
export default function ConFetch() {
  const [lecturas, setLecturas] = useState(null);
  const [errorLista, setErrorLista] = useState(null);
  const [version, setVersion] = useState(0); // cambia cuando hay que volver a pedir

  const [titulo, setTitulo] = useState("");
  const [enviando, setEnviando] = useState(false);
  const [errorEnvio, setErrorEnvio] = useState(null);
  const [fallo, setFallo] = useState(false);

  useEffect(() => {
    // vigente: si llega una respuesta antigua, se descarta
    let vigente = true;
    pedirLecturas()
      .then((datos) => vigente && setLecturas(datos))
      .catch((err) => vigente && setErrorLista(err));
    return () => {
      vigente = false;
    };
  }, [version]);

  async function guardar(e) {
    e.preventDefault();
    setEnviando(true);
    setErrorEnvio(null);
    try {
      await crearLectura({ titulo, fallo });
      // Solo si ha ido bien: se vacía el campo...
      setTitulo("");
      // ...y se vuelve a pedir la lista, porque la que tenemos ya es antigua
      setVersion((v) => v + 1);
    } catch (err) {
      setErrorEnvio(err);
    } finally {
      setEnviando(false); // haya ido bien o mal
    }
  }

  return (
    <main>
      <h1>Mis lecturas, con fetch</h1>
      <form onSubmit={guardar}>
        <label>
          Título{" "}
          <input value={titulo} onChange={(e) => setTitulo(e.target.value)} required />
        </label>{" "}
        {/* Desactivado mientras se envía: un doble clic no crea dos libros */}
        <button disabled={enviando}>{enviando ? "Guardando..." : "Añadir"}</button>
        {errorEnvio && <p role="alert">No se ha guardado: {errorEnvio.message}</p>}
      </form>

      <label>
        <input type="checkbox" checked={fallo} onChange={(e) => setFallo(e.target.checked)} />{" "}
        Que falle el servidor
      </label>

      {errorLista && <p role="alert">No se ha podido cargar la lista.</p>}
      {!lecturas && !errorLista && <p role="status">Cargando...</p>}
      <ul>
        {lecturas?.map((l) => (
          <li key={l.id}>{l.titulo}</li>
        ))}
      </ul>
    </main>
  );
}
