import { useState } from "react";
import GridMovie from "./GridMovie";
import { useForm } from "react-hook-form";

const FormMovie = () => {
  const [peliculas, setPeliculas] = useState([]);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const crearPelicula = (data, e) => {
    console.log(data);
    const nuevaPeli = { ...data, id: crypto.randomUUID() };
    //agregar el objeto data al array
    // console.log(crypto.randomUUID())
    console.log(nuevaPeli);
    setPeliculas([...peliculas, nuevaPeli]);
    e.target.reset();
  };

  const borrarPelicula = (id) => {
    const peliculasActualizadas = peliculas.filter((pelicula) => pelicula.id !== id);
    setPeliculas(peliculasActualizadas);
  };

  return (
    <section>
      <form
        className="border border-slate-300 dark:border-slate-700 p-8 rounded-lg bg-white dark:bg-slate-800 transition-colors"
        onSubmit={handleSubmit((data, e) => crearPelicula(data, e))}
      >
        <div className="mb-4">
          <label className="block mb-1 font-semibold text-slate-700 dark:text-slate-200">
            Nombre película
          </label>
          <input
            type="text"
            maxLength={50}
            placeholder="Ej: Titanic"
            name="nombrePelicula"
            className="w-full border border-slate-300 dark:border-slate-600 rounded p-2 dark:bg-slate-700 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/80"
            {...register("nombrePelicula", {
              required: "El nombre de la pelicula es un dato obligatorio",
              minLength: {
                value: 2,
                message:
                  "El nombre de la pelicula debe contenter como minimo 2 caracteres",
              },
              maxLength: {
                value: 50,
                message:
                  "El nombre de la pelicula debe contener como maximo 50 caracteres",
              },
            })}
          />
          <p className="text-sm text-red-600 mt-2">
            {errors.nombrePelicula?.message}
          </p>
        </div>
        <div>
          <label className="block mb-1 font-semibold text-slate-700 dark:text-slate-200">
            Descripción
          </label>
          <textarea
            rows="3"
            placeholder="Resumen de la trama..."
            name="descripcion"
            className="w-full border border-slate-300 dark:border-slate-600 rounded p-2 dark:bg-slate-700 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/80"
            {...register("descripcion", {
              required: "La descripción es un dato obligatorio",
              minLength: {
                value: 5,
                message:
                  "La descripción debe contenter como minimo 5 caracteres",
              },
              maxLength: {
                value: 250,
                message:
                  "La descripción debe contener como maximo 250 caracteres",
              },
              // todo: buscar una expresion regular mas robusta para quitar caracteres especiales
              pattern: {
                value: /[a-zA-Z0-9]+$/,
                message:
                  "La descripción debe solo puede contener caracteres de la a-z mayúsculas o minúsculas y números",
              },
            })}
          />
          <p className="text-sm text-red-600 mt-2">
            {errors.descripcion?.message}
          </p>
        </div>

        {/* Campo: Categoría */}
        <div>
          <label className="block mb-1 font-semibold text-slate-700 dark:text-slate-200">
            Categoría
          </label>
          <select
            name="categoria"
            className="w-full border border-slate-300 dark:border-slate-600 rounded p-2 dark:bg-slate-700 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/80"
            {...register("categoria", {
              required: "la categoria es un dato obligatorio",
            })}
          >
            <option value="">Seleccione una categoría</option>
            <option value="aventura">Aventura</option>
            <option value="comedia">Comedia</option>
            <option value="romance">Romance</option>
            <option value="terror">Terror</option>
          </select>
          <p className="text-sm text-red-600 mt-2">
            {errors.categoria?.message}
          </p>
        </div>

        {/* Botón */}
        <button
          type="submit"
          className="mt-3 bg-blue-600 text-white px-6 py-2 rounded font-medium hover:bg-blue-700 transition-colors w-full sm:w-auto cursor-pointer"
        >
          Enviar Película
        </button>
      </form>
      <GridMovie
        peliculasProps={peliculas}
        borrarPeliculaProps={borrarPelicula}
      ></GridMovie>
    </section>
  );
};

export default FormMovie;
