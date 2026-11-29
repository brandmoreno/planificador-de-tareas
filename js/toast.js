// toast.js: avisos pequeños que desaparecen solos.
import { el } from "./utils.js";

const container = document.getElementById("toastContainer");
const ICONOS = { success: "✓", error: "!", info: "i" };

// type puede ser "success", "error" o "info"
export function showToast(message, type = "success") {
    const toast = el("div", "toast-doable " + type);
    toast.setAttribute("role", "status");
    toast.append(el("span", "toast-icon", ICONOS[type]), el("span", "", message));

    toast.addEventListener("click", () => toast.remove());
    container.append(toast);

    // El contenedor es un "popover": se dibuja en la capa superior del navegador.
    // Al mostrarlo de nuevo queda por encima de la ventana de crear/editar si está abierta.
    container.hidePopover();
    container.showPopover();

    setTimeout(() => toast.remove(), 3500);
}
