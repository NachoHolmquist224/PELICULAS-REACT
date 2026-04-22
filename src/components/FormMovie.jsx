import { useState } from "react";
import GridMovie from "./GridMovie";
import { useForm } from "react-hook-form"

const FormMovie = () => {
  const [peliculas, setPeliculas] = useState([])
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm()

  const crearPelicula = (data)=>{
    console.log(data)

  }
  
  return (
    <section>
      <form  className="border border-slate-300 dark:border-slate-700 p-8 rounded-lg bg-white dark:bg-slate-800 transition-colors"
      onSubmit={handleSubmit(crearPelicula)}
      >
        <div className="mb-4">
          <label className="block mb-1 font-semibold text-slate-700 dark:text-slate-200">Nombre película</label>
          <input type="text" placeholder="Ej: Titanic" name="nombrePelicula"  className="w-full border border-slate-300 dark:border-slate-600 rounded p-2 dark:bg-slate-700 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/80" {...register("nombrePelicula", { 
            required: 'El nombre de la pelicula es un dato obligatorio',
            minLength:{
              value: 2,
              message: 'El nombre de la pelicula debe contenter como minimo 2 caracteres'
            }  
            })} />
          <p className="text-sm text-red-600 mt-2">{errors.nombrePelicula?.message}</p>
        </div>
        <div>
          <label className="block mb-1 font-semibold text-slate-700 dark:text-slate-200">Descripción</label>
          <textarea
            rows="3"
            placeholder="Resumen de la trama..."
            name="descripcion"
            className="w-full border border-slate-300 dark:border-slate-600 rounded p-2 dark:bg-slate-700 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/80"  {...register("descripcion", { 
            required: 'descripcion es un dato obligatorio',
            minLength:{
              value: 2,
              message: 'descripcion debe contenter como minimo 2 caracteres'
            }  
            })}
          />
          <p className="text-sm text-red-600 mt-2">{errors.descripcion?.message}</p>
        </div>

        {/* Campo: Categoría */}
        <div>
          <label className="block mb-1 font-semibold text-slate-700 dark:text-slate-200">Categoría</label>
          <select name="categoria" className="w-full border border-slate-300 dark:border-slate-600 rounded p-2 dark:bg-slate-700 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/80">
            <option value="">Seleccione una categoría</option>
            <option value="aventura">Aventura</option>
            <option value="comedia">Comedia</option>
            <option value="romance">Romance</option>
            <option value="terror">Terror</option>
          </select>
          <p className="text-sm text-red-600 mt-2">Un error posible</p>
        </div>

        {/* Botón */}
        <button type="submit"  className="bg-blue-600 text-white px-6 py-2 rounded font-medium hover:bg-blue-700 transition-colors w-full sm:w-auto cursor-pointer">Enviar Película</button>
      </form>
      <GridMovie></GridMovie>
    </section>
  );
};

export default FormMovie;
