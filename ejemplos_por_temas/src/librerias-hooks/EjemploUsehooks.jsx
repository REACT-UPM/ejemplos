import { useState } from "react";
import { useCopyToClipboard, useDebounceValue, useLocalStorage, useMediaQuery } from "usehooks-ts";

export default function EjemploUsehooks() {
  const [nombre, setNombre] = useLocalStorage("ejemplo.nombre", "");
  const esMovil = useMediaQuery("(max-width: 600px)");
  const [copiado, copiar] = useCopyToClipboard();
  const [texto, setTexto] = useState("");
  // Ojo: no recibe el valor en cada render, se cambia con su función
  const [buscado, setBuscado] = useDebounceValue("", 500);

  return (
    <section>
      <h2>usehooks-ts</h2>
      <p>Pantalla {esMovil ? "pequeña" : "grande"}</p>
      <label>
        Nombre (se guarda) <input value={nombre} onChange={(e) => setNombre(e.target.value)} />
      </label>{" "}
      <button onClick={() => copiar(nombre)}>{copiado ? "Copiado" : "Copiar"}</button>
      <p>
        <label>
          Buscar{" "}
          <input
            value={texto}
            onChange={(e) => {
              setTexto(e.target.value);
              setBuscado(e.target.value);
            }}
          />
        </label>{" "}
        Se buscaría: <output>{buscado}</output>
      </p>
    </section>
  );
}
