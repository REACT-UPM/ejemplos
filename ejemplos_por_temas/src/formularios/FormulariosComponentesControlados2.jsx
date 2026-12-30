import { useState } from "react";

//formularios con validación de input de usuario
export default function FormulariosComponentesControlados2() {
  const [name, setName] = useState("");
  const [error, setError] = useState(null);
  const [caracteres, setCaracteres] = useState(0);
  function onSubmit() {
    console.log("Name value: " + name);



    undefined.hola;
  }
  function checkName(content) {
    if(content.startsWith('p') || content.startsWith('a')) {
      setName(content);
      setCaracteres(content.length);
      setError(null);
    } else {
      setError("Nombre tiene que empezar por 'p' o por 'a'");
    }
  }


  return (<>
    {error && <div className="Error">{error}</div>}
    <form onSubmit={(e) => {
      e.preventDefault();
      onSubmit();
    }}>
      <input type="text" name="name" placeholder="Tu nombre" 
        value={name} onChange={(e) => checkName(e.target.value)} required />
      <span>Caracteres: {caracteres}</span>
      <input type="submit" value="Submit" />
    </form>
    </>
  );
}

