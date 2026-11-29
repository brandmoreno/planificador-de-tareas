// validation.js: reglas del formulario de tareas.
import { todayKey } from "./utils.js";

// Devuelve el mensaje de error, o "" si todo está bien.
// originalDate es la fecha que ya tenía la tarea al editarla ("" si la tarea es nueva).
export function validateTask(task, originalDate = "") {
    if (task.nombre.length <= 8) {
        return "El nombre debe tener más de 8 caracteres";
    }

    if (task.descripcion.length <= 15) {
        return "La descripción debe tener más de 15 caracteres";
    }

    if (task.asignadoA.length <= 8) {
        return "El nombre de la persona asignada debe tener más de 8 caracteres";
    }

    if (task.fechaDeEntrega === "") {
        return "La fecha no puede estar vacía";
    }

    // Solo se permiten fechas desde hoy. Al editar se acepta la fecha que la tarea ya tenía,
    // para poder cambiar el estado de una tarea vencida sin tener que cambiarle la fecha.
    if (task.fechaDeEntrega < todayKey() && task.fechaDeEntrega !== originalDate) {
        return "La fecha de entrega no puede ser anterior a hoy";
    }

    if (task.estado === "") {
        return "Debes seleccionar un estado";
    }

    return "";
}
