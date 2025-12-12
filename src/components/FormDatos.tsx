// ---------------------------------
// Importaciones
// ---------------------------------
import type { Form } from "../types/FormTypes"                // Tipado de los registros
import { PencilSquareIcon, XCircleIcon } from "@heroicons/react/24/outline"  // Íconos de editar y eliminar

// ---------------------------------
// Props del componente
// ---------------------------------
type Props = {
  datos: Form[]                                         // Array de registros a mostrar
  editarRegistro: (registro: Form) => void             // Función para seleccionar un registro y editarlo
  eliminarRegistro: (registro:Form) => void           // Función para seleccionar un registro y eliminarlo
}

// ---------------------------------
// Componente FormDatos
// ---------------------------------
export default function FormDatos({ datos, editarRegistro, eliminarRegistro }: Props) {
  return (
    <>
      {/* Título de la sección */}
      <h1>Datos registrados</h1>

      {datos.length === 0 ? (
        // Mensaje si no hay registros
        <p className="text-gray-500">No hay datos aún.</p>
      ) : (
        // Lista de registros
        <ul className="space-y-2">
          {datos.map((dato) => (
            <li key={dato.id} className="border p-3 rounded-lg bg-gray-100">
              
              {/* Mostrar información del registro */}
              <p><strong>Nombre:</strong> {dato.nombre}</p>
              <p><strong>Dirección:</strong> {dato.direccion}</p>

              {/* Botón Editar */}
              <button
                onClick={() => editarRegistro(dato)}   // Llama a la función para cargar este registro en el formulario
              >
                <PencilSquareIcon className="h-8 w-8 text-gray-800" />
              </button>

              {/* Botón Eliminar */}
              <button
                onClick={() => eliminarRegistro(dato)} 
              >
                <XCircleIcon className="h-8 w-8 text-red-500" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </>
  )
}
