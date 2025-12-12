// ---------------------------------
// Importaciones
// ---------------------------------
import { useEffect, useReducer } from "react"        // Hooks de React
import { formReducer } from "../state/formReducer"   // Reducer para manejar el estado del formulario
import { initialForm } from "../state/initialForm"   // Estado inicial del formulario
import type { Form } from "../types/FormTypes"       // Tipado del formulario

// ---------------------------------
// Props del componente Form
// ---------------------------------
type Props = {
  agregarDatos: (data: Form) => void        // Función para agregar un nuevo registro al estado global
  formActivo: Form | null                   // Registro seleccionado para editar, null si se va a crear uno nuevo
  actualizarDatos: (data: Form) => void     // Función para actualizar un registro existente
}

// ---------------------------------
// Componente Form
// ---------------------------------
export default function Form({ agregarDatos, actualizarDatos, formActivo }: Props) {

  // -------------------------------
  // useReducer para manejar el estado del formulario
  // -------------------------------
  const [form, dispatch] = useReducer(formReducer, initialForm)

  // -------------------------------
  // handleChange: captura cambios en los inputs
  // -------------------------------
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    // Envía la acción al reducer para actualizar el campo correspondiente
    dispatch({
      type: "CHANGE_VALUE",
      name: e.target.name,  // nombre del input (nombre, direccion, etc.)
      value: e.target.value // valor ingresado por el usuario
    })
  }

  // -------------------------------
  // handleSubmit: maneja el envío del formulario
  // -------------------------------
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()  // Evita recargar la página al enviar el formulario
    console.log("Datos Enviados", form)

    if (form.id === 0) {
      // Si el id es 0 → es un registro nuevo
      agregarDatos(form)
    } else {
      // Si ya tiene id → es un registro existente, actualizarlo
      actualizarDatos(form)
    }

    // Limpiar el formulario después de enviar
    dispatch({ type: "RESET" })
  }

  // -------------------------------
  // useEffect: carga los datos de un registro seleccionado para editar
  // -------------------------------
  useEffect(() => {
    if (formActivo) {
      // Si hay un registro activo, cargarlo en el formulario
      dispatch({ type: "LOAD_FORM", payload: formActivo })
    }
  }, [formActivo])

  // -------------------------------
  // Renderizado del formulario
  // -------------------------------
  return (
    <>
      <form
        action=""
        onSubmit={handleSubmit}
        className="container mx-auto px-8 sm:px-8 lg:px-40"
      >
        {/* Input para Nombre */}
        <div className="grid grid-cols-1 gap-3 pt-2">
          <label htmlFor="nombre" className="font-bold">Nombre:</label>
          <input
            id="nombre"
            name="nombre"
            type="text"
            className="border p-2 rounded-lg"
            placeholder="Ej. Javier Sanchez"
            value={form.nombre}       // Valor del input controlado
            onChange={handleChange}   // Actualiza el estado al escribir
          />
        </div>

        {/* Input para Dirección */}
        <div className="grid grid-cols-1 gap-3 pt-2">
          <label htmlFor="direccion" className="font-bold">Direccion:</label>
          <input
            id="direccion"
            name="direccion"
            type="text"
            className="border p-2 rounded-lg"
            placeholder="Ej. Sauces 8"
            value={form.direccion}    // Valor del input controlado
            onChange={handleChange}   // Actualiza el estado al escribir
          />
        </div>

        {/* Botón de enviar */}
        <input
          type="submit"
          className="bg-gray-800 hover:bg-gray-900 w-full my-10 p-2
                     font-bold uppercase text-white cursor-pointer"
        />
      </form>
    </>
  )
}
