import './App.css'
import Form from "./components/Form"
import FormDatos from "./components/FormDatos"
import { useState } from "react"
import type { Form as FormType } from "./types/FormTypes" 

function App() {

  // -------------------------------
  // Estado global de la aplicación
  // -------------------------------

  // Array de todos los registros del CRUD
  const [datos, setDatos] = useState<FormType[]>([]);

  // Registro activo para editar (null significa que estamos creando uno nuevo)
  const [formActivo, setFormActivo] = useState<FormType | null>(null)

  // -------------------------------
  // Funciones para manejar los datos
  // -------------------------------

  // Agrega un nuevo registro al array de datos
  const agregarDatos = (dato: FormType) => {
    // Asignar un id único usando Date.now()
    setDatos([...datos, { ...dato, id: Date.now() }])
  }

  // Actualiza un registro existente en el array de datos
  const actualizarDatos = (dato: FormType) => {
    setDatos(datos.map(d => (d.id === dato.id ? dato : d)))
    setFormActivo(null) // Limpiar el formulario después de actualizar
  }

  // Establece un registro como activo para cargarlo en el formulario
  const editarRegistro = (dato: FormType) => {
    setFormActivo(dato)
  }

  // Elimina un registro del array de datos filtrando por su id
  const eliminarRegistro = (dato: FormType) => {
    setDatos(prev => prev.filter(d => d.id !== dato.id))
  }

  // -------------------------------
  // Renderizado del componente
  // -------------------------------
  return (
    <>
      {/* Título principal */}
      <h1 className='bg-blue-200 py-10 text-center font-bold'>
        PRACTICA DE CRUD CON REACT
      </h1>

      {/* Formulario para crear o editar registros */}
      <Form
        agregarDatos={agregarDatos}       // Función para crear un nuevo registro
        formActivo={formActivo}           // Registro activo a editar
        actualizarDatos={actualizarDatos} // Función para actualizar un registro existente
      />
    
      {/* Lista de datos registrados */}
      <section className='p-10 mx-auto max-w-4xl'>
        <FormDatos 
          datos={datos}                 // Array de registros
          editarRegistro={editarRegistro} // Función para seleccionar un registro a editar
          eliminarRegistro={eliminarRegistro } // Función para seleccionar un registro a eliminar
        />
      </section>
    </>
  )
}

export default App
