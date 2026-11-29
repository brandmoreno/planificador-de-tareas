// board.js: tablero con una columna por estado. Las tarjetas se arrastran entre columnas.
import { el, ESTADOS, formatDate, isOverdue } from "./utils.js";

function createCard(task, onTaskClick) {
    const card = el("div", "card-task");
    card.draggable = true;

    const dateClass = isOverdue(task) ? "task-date overdue-text" : "task-date";
    const meta = el("div", "card-task-meta");
    meta.append(el("span", "task-id", "#" + task.id), el("span", dateClass, formatDate(task.fechaDeEntrega)));

    card.append(el("div", "card-task-title", task.nombre), meta);

    card.addEventListener("click", () => onTaskClick(task));
    card.addEventListener("dragstart", (event) => {
        event.dataTransfer.setData("text/plain", task.id); // guarda qué tarea se arrastra
    });
    return card;
}

export function renderBoard(container, tasks, { onTaskClick, onMove }) {
    container.innerHTML = "";

    for (const estado of ESTADOS) {
        const columnTasks = tasks.filter(task => task.estado === estado.value);

        const header = el("div", "board-column-header");
        const title = el("span", "board-title");
        title.append(el("span", "dot " + estado.css), estado.label);
        header.append(title, el("span", "board-count", String(columnTasks.length)));

        const list = el("div", "board-list");
        for (const task of columnTasks) {
            list.append(createCard(task, onTaskClick));
        }

        // La lista es la zona donde se pueden soltar tarjetas
        list.addEventListener("dragover", (event) => {
            event.preventDefault(); // sin esto el navegador no permite soltar
            list.classList.add("drag-over");
        });
        list.addEventListener("dragleave", () => list.classList.remove("drag-over"));
        list.addEventListener("drop", (event) => {
            event.preventDefault();
            list.classList.remove("drag-over");
            onMove(Number(event.dataTransfer.getData("text/plain")), estado.value);
        });

        const column = el("div", "board-column");
        column.append(header, list);
        container.append(column);
    }
}

