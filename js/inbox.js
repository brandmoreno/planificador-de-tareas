// inbox.js: lista rápida de tareas, ordenadas por fecha de entrega.
import { el, createBadge, formatDate, ESTADO_FINAL } from "./utils.js";

export function renderInbox(container, tasks, { onTaskClick, onToggleDone }) {
    container.innerHTML = "";

    if (tasks.length === 0) {
        container.append(el("li", "empty", "No hay tareas para mostrar"));
        return;
    }

    const sortedTasks = [...tasks].sort((a, b) =>
        a.fechaDeEntrega.localeCompare(b.fechaDeEntrega) || a.id - b.id);

    for (const task of sortedTasks) {
        const isDone = task.estado === ESTADO_FINAL;

        const checkbox = el("input", "inbox-check");
        checkbox.type = "checkbox";
        checkbox.checked = isDone;
        checkbox.setAttribute("aria-label", "Marcar como hecha");
        checkbox.addEventListener("change", () => onToggleDone(task));

        const title = el("button", isDone ? "inbox-title is-done" : "inbox-title", task.nombre);
        title.type = "button";
        title.addEventListener("click", () => onTaskClick(task));

        const meta = el("span", "inbox-meta");
        meta.append(
            createBadge(task.estado),
            el("span", "task-date", formatDate(task.fechaDeEntrega)),
            el("span", "task-id", "#" + task.id)
        );

        const row = el("li", "inbox-row");
        row.append(checkbox, title, meta);
        container.append(row);
    }
}

