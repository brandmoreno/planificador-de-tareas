// calendar.js: dibuja la cuadrícula del mes con las tareas en su fecha de entrega.
import { el, getEstado, toDateKey, todayKey, isOverdue, DIAS_SEMANA } from "./utils.js";

// Devuelve todas las fechas (AAAA-MM-DD) que se muestran en el mes.
// La cuadrícula empieza en lunes y termina en domingo.
export function getMonthDays(year, month) {
    const firstDay = new Date(year, month, 1);
    const offset = (firstDay.getDay() + 6) % 7; // lunes = 0 ... domingo = 6
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const totalCells = Math.ceil((offset + daysInMonth) / 7) * 7;

    const days = [];
    for (let i = 0; i < totalCells; i++) {
        days.push(toDateKey(new Date(year, month, 1 - offset + i)));
    }
    return days;
}

function createChip(task, onTaskClick) {
    const estado = getEstado(task.estado);
    const overdue = isOverdue(task) ? " overdue" : "";

    const chip = el("button", "chip " + estado.css + overdue);
    chip.type = "button";
    chip.append(el("span", "chip-title", task.nombre), el("span", "chip-id", "#" + task.id));

    chip.addEventListener("click", (event) => {
        event.stopPropagation(); // evita que se abra "nueva tarea" del día
        onTaskClick(task);
    });
    return chip;
}

export function renderCalendar(container, year, month, tasks, { onTaskClick, onDayClick }) {
    container.innerHTML = "";

    for (const name of DIAS_SEMANA) {
        container.append(el("div", "weekday", name));
    }

    const today = todayKey();

    for (const dateKey of getMonthDays(year, month)) {
        const isCurrentMonth = Number(dateKey.slice(5, 7)) === month + 1;

        let className = "day";
        if (!isCurrentMonth) className += " outside";
        if (dateKey === today) className += " today";
        if (dateKey < today) className += " past";

        const cell = el("div", className);
        cell.append(el("span", "day-number", String(Number(dateKey.slice(8)))));

        for (const task of tasks.filter(t => t.fechaDeEntrega === dateKey)) {
            cell.append(createChip(task, onTaskClick));
        }

        cell.addEventListener("click", () => onDayClick(dateKey));
        container.append(cell);
    }
}

