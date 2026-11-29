// utils.js: constantes y funciones pequeñas que usan varios archivos.

// Estados que acepta el backend. "value" es el texto que se guarda en la base de datos.
export const ESTADOS = [
    { value: "POR HACER", label: "Por hacer", css: "estado-todo" },
    { value: "EN PROCESO", label: "En proceso", css: "estado-doing" },
    { value: "REVISIÓN", label: "Revisión", css: "estado-review" },
    { value: "HECHO", label: "Hecho", css: "estado-done" }
];

export const ESTADO_INICIAL = ESTADOS[0].value;
export const ESTADO_FINAL = "HECHO";

export const MESES = ["Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio",
    "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"];
export const MESES_CORTOS = ["ene", "feb", "mar", "abr", "may", "jun",
    "jul", "ago", "sep", "oct", "nov", "dic"];
export const DIAS_SEMANA = ["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb", "Dom"];

// Crea un elemento HTML con su clase y su texto (evita repetir 3 líneas cada vez).
export function el(tag, className = "", text = "") {
    const element = document.createElement(tag);
    element.className = className;
    element.textContent = text;
    return element;
}

export function getEstado(value) {
    return ESTADOS.find(estado => estado.value === value);
}

export function createBadge(value) {
    const estado = getEstado(value);
    return el("span", "badge-estado etiqueta " + estado.css, estado.label);
}

// Las fechas se manejan siempre como texto "AAAA-MM-DD".
// Así se evitan los errores de zona horaria que aparecen con new Date("2026-11-26").
export function toDateKey(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return year + "-" + month + "-" + day;
}

export function todayKey() {
    return toDateKey(new Date());
}

// "2026-11-26" -> "26 nov 2026"
export function formatDate(dateKey) {
    const [year, month, day] = dateKey.split("-").map(Number);
    return day + " " + MESES_CORTOS[month - 1] + " " + year;
}

// Una tarea está vencida si su fecha ya pasó y todavía no está en HECHO.
export function isOverdue(task) {
    return task.estado !== ESTADO_FINAL && task.fechaDeEntrega < todayKey();
}
