// ---------------------------------
// Tipado para las acciones que puede manejar el reducer
// ---------------------------------
import type { Form } from "../types/FormTypes"   // Importamos el tipo Form para asegurar que los datos sean consistentes

// Definimos los posibles tipos de acción que el reducer puede manejar
type action = 
    | { type: "SET-ACTIVE-ID", payload: { id: Form['id'] } }   // Acción para establecer un ID activo, útil para la edición
    | { type: "CHANGE_VALUE"; name: string; value: string }      // Acción para actualizar un campo específico del formulario
    | { type: "RESET" }                                         // Acción para resetear el formulario a su estado inicial
    | { type: "LOAD_FORM"; payload: Form }                       // Acción para cargar un formulario específico (para editarlo)
    | { type: "DELETE_FORM" };                                   // Acción para eliminar el formulario actual (resetea a vacío)

// ---------------------------------
// Reducer para manejar el estado del formulario
// ---------------------------------
export const formReducer = (state: Form, action: action): Form => {
    // Dependiendo del tipo de acción, actualizamos el estado de una manera u otra
    switch (action.type) {
        
        // Acción para actualizar un campo del formulario
        case "CHANGE_VALUE":
            return {
                ...state,              // Conserva los valores previos
                [action.name]: action.value, // Actualiza el campo correspondiente con el nuevo valor
            };

        // Acción para resetear el formulario
        case "RESET":
            return {
                id: 0,               // Restablece el ID a 0 (nuevo registro)
                nombre: "",          // Vacía el campo de nombre
                direccion: "",       // Vacía el campo de dirección
            };

        // Acción para cargar un formulario y llenarlo con datos (útil para editar)
        case "LOAD_FORM":
            return {
                ...action.payload,   // Carga los datos del formulario pasado en payload
            };

        case "DELETE_FORM":
            // Aquí simplemente reseteamos el formulario a vacío
            return {
                id: 0,
                nombre: "",
                direccion: "",
            };

        // Acción por defecto (no hace nada si no se reconoce el tipo de acción)
        default:
            return state;
    }
}
