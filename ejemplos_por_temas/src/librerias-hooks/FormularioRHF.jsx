import { useState } from "react";
import { useForm } from "react-hook-form";

const ANIO_ACTUAL = new Date().getFullYear();

export default function FormularioRHF() {
  const [guardado, setGuardado] = useState(null);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({ defaultValues: { titulo: "", anio: "" } });

  function guardar(datos) {
    setGuardado(datos);
    reset();
  }

  return (
    <section>
      <h2>React Hook Form</h2>
      {/* noValidate: los avisos los pintamos nosotros, no el navegador */}
      <form onSubmit={handleSubmit(guardar)} noValidate>
        <p>
          <label htmlFor="titulo">Título</label>{" "}
          <input
            id="titulo"
            aria-invalid={!!errors.titulo}
            {...register("titulo", {
              required: "Escribe un título",
              minLength: { value: 2, message: "Mínimo 2 caracteres" },
            })}
          />{" "}
          {errors.titulo && <span role="alert">{errors.titulo.message}</span>}
        </p>
        <p>
          <label htmlFor="anio">Año</label>{" "}
          <input
            id="anio"
            type="number"
            aria-invalid={!!errors.anio}
            {...register("anio", {
              valueAsNumber: true,
              required: "Escribe un año",
              max: { value: ANIO_ACTUAL, message: "El año no puede ser futuro" },
            })}
          />{" "}
          {errors.anio && <span role="alert">{errors.anio.message}</span>}
        </p>
        <button disabled={isSubmitting}>Guardar</button>
      </form>
      {guardado && (
        <p>
          Guardado: {guardado.titulo} ({guardado.anio})
        </p>
      )}
    </section>
  );
}
