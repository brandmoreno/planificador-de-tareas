// main.js: guarda el estado de la app y conecta todo (vistas, ventana, buscador y backend).
import { getTasks, createTask, updateTask, deleteTask } from "./api.js";
import { renderCalendar } from "./calendar.js";
import { renderBoard } from "./board.js";
import { renderInbox } from "./inbox.js";
import { showToast } from "./toast.js";
import { validateTask } from "./validation.js";
import { el, ESTADOS, ESTADO_INICIAL, ESTADO_FINAL, MESES, getEstado, todayKey } from "./utils.js";

// ---------- Estado de la aplicación ----------
let tasks = [];                 // todas las tareas (vienen del backend)
let currentView = "board";      // calendar | board | inbox (la app siempre arranca en el Tablero)
let searchText = "";            // lo que se escribe en el buscador
let estadoFilter = "";          // "" = sin filtro por estado
let confirmingDelete = false;   // true después del primer clic en "Eliminar"
let originalDate = "";          // fecha que tenía la tarea al abrir la ventana ("" si es nueva)

const today = new Date();
let shownMonth = new Date(today.getFullYear(), today.getMonth(), 1);

// ---------- Elementos del HTML ----------
const searchInput = document.getElementById("searchInput");
const newTaskButton = document.getElementById("newTaskButton");
const counters = document.getElementById("counters");
const monthTitle = document.getElementById("monthTitle");
const calendarGrid = document.getElementById("calendarGrid");
const board = document.getElementById("board");
const inboxList = document.getElementById("inboxList");
const quickAddForm = document.getElementById("quickAddForm");
const quickAddInput = document.getElementById("quickAddInput");
const navButtons = document.querySelectorAll(".nav-btn");

const views = {
    calendar: document.getElementById("calendarView"),
    board: document.getElementById("boardView"),
    inbox: document.getElementById("inboxView")
};

const taskDialog = document.getElementById("taskDialog");
const taskForm = document.getElementById("taskForm");
const dialogTitle = document.getElementById("dialogTitle");
const taskIdInput = document.getElementById("taskId");
const nombreInput = document.getElementById("nombreInput");
const descripcionInput = document.getElementById("descripcionInput");
const asignadoInput = document.getElementById("asignadoInput");
const fechaInput = document.getElementById("fechaInput");
const estadoSelect = document.getElementById("estadoSelect");
const deleteButton = document.getElementById("deleteButton");

// ---------- Filtros ----------
// Aplica el buscador (por título o #ID) y el filtro por estado.
function getVisibleTasks() {
    const text = searchText.trim().toLowerCase().replace("#", "");

    return tasks.filter(task => {
        const matchesEstado = estadoFilter === "" || task.estado === estadoFilter;
        const matchesSearch = text === ""
            || task.nombre.toLowerCase().includes(text)
            || String(task.id) === text;
        return matchesEstado && matchesSearch;
    });
}

// ---------- Dibujar ----------
function createCounter(value, label, count) {
    const button = el("button", "counter", label + ": " + count);
    button.type = "button";
    button.classList.toggle("active", estadoFilter === value);

    button.addEventListener("click", () => {
        estadoFilter = estadoFilter === value ? "" : value; // segundo clic quita el filtro
        render();
    });
    return button;
}

function renderCounters() {
    counters.innerHTML = "";
    counters.append(createCounter("", "Total", tasks.length));

    for (const estado of ESTADOS) {
        const count = tasks.filter(task => task.estado === estado.value).length;
        counters.append(createCounter(estado.value, estado.label, count));
    }
}

function render() {
    const visibleTasks = getVisibleTasks();
    renderCounters();

    if (currentView === "calendar") {
        monthTitle.textContent = MESES[shownMonth.getMonth()] + " " + shownMonth.getFullYear();
        renderCalendar(calendarGrid, shownMonth.getFullYear(), shownMonth.getMonth(), visibleTasks,
            { onTaskClick: openEditDialog, onDayClick: openCreateFromDay });
    } else if (currentView === "board") {
        renderBoard(board, visibleTasks, { onTaskClick: openEditDialog, onMove: moveTask });
    } else {
        renderInbox(inboxList, visibleTasks, { onTaskClick: openEditDialog, onToggleDone: toggleDone });
    }
}

function showView(name) {
    currentView = name;

    for (const [key, section] of Object.entries(views)) {
        section.hidden = key !== name;
    }
    for (const button of navButtons) {
        button.classList.toggle("active", button.dataset.view === name);
    }
    render();
}

// ---------- Backend ----------
async function loadTasks() {
    try {
        tasks = await getTasks();
        render();
    } catch (error) {
        showToast(error.message, "error");
    }
}

// Cambia solo el estado de una tarea (se usa en el tablero y en el inbox).
async function changeEstado(task, newEstado) {
    if (task.estado === newEstado) {
        return;
    }

    try {
        await updateTask(task.id, { ...task, estado: newEstado });
        showToast("Tarea #" + task.id + " ahora está en «" + getEstado(newEstado).label + "»");
        await loadTasks();
    } catch (error) {
        showToast(error.message, "error");
        render(); // vuelve a dibujar para deshacer lo que el usuario veía cambiado
    }
}

function moveTask(taskId, newEstado) {
    const task = tasks.find(t => t.id === taskId);
    if (task) {
        changeEstado(task, newEstado);
    }
}

function toggleDone(task) {
    changeEstado(task, task.estado === ESTADO_FINAL ? ESTADO_INICIAL : ESTADO_FINAL);
}

// ---------- Ventana de crear / editar ----------
function resetDeleteButton() {
    confirmingDelete = false;
    deleteButton.textContent = "Eliminar";
    deleteButton.classList.remove("confirm");
}

function openCreateDialog(dateKey = todayKey(), nombre = "") {
    taskForm.reset();
    taskIdInput.value = "";
    originalDate = "";
    dialogTitle.textContent = "Nueva tarea";
    nombreInput.value = nombre;
    fechaInput.min = todayKey(); // el selector de fecha no deja elegir días pasados
    fechaInput.value = dateKey;
    deleteButton.hidden = true;
    resetDeleteButton();
    taskDialog.showModal();
}

// Clic en un día del calendario: crea una tarea para ese día (si no es pasado).
function openCreateFromDay(dateKey) {
    if (dateKey < todayKey()) {
        showToast("No se pueden crear tareas en fechas pasadas", "error");
        return;
    }
    openCreateDialog(dateKey);
}

function openEditDialog(task) {
    taskForm.reset();
    taskIdInput.value = task.id;
    originalDate = task.fechaDeEntrega;
    dialogTitle.textContent = "Tarea #" + task.id;
    nombreInput.value = task.nombre;
    descripcionInput.value = task.descripcion || "";
    asignadoInput.value = task.asignadoA;
    fechaInput.removeAttribute("min"); // al editar, validateTask revisa la fecha
    fechaInput.value = task.fechaDeEntrega;
    estadoSelect.value = task.estado;
    deleteButton.hidden = false;
    resetDeleteButton();
    taskDialog.showModal();
}

taskForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const id = taskIdInput.value; // vacío = tarea nueva
    const task = {
        nombre: nombreInput.value.trim(),
        descripcion: descripcionInput.value.trim(),
        asignadoA: asignadoInput.value.trim(),
        fechaDeEntrega: fechaInput.value,
        estado: estadoSelect.value
    };

    const validationError = validateTask(task, originalDate);
    if (validationError !== "") {
        showToast(validationError, "error");
        return;
    }

    try {
        if (id) {
            await updateTask(id, task);
            showToast("Tarea actualizada");
        } else {
            await createTask(task);
            showToast("Tarea agregada");
        }
        taskDialog.close();
        await loadTasks();
    } catch (error) {
        showToast(error.message, "error");
    }
});

// El primer clic pide confirmación y el segundo elimina.
deleteButton.addEventListener("click", async () => {
    if (!confirmingDelete) {
        confirmingDelete = true;
        deleteButton.textContent = "¿Seguro? Clic otra vez";
        deleteButton.classList.add("confirm");
        return;
    }

    try {
        await deleteTask(taskIdInput.value);
        taskDialog.close();
        showToast("Tarea eliminada", "info");
        await loadTasks();
    } catch (error) {
        showToast(error.message, "error");
    }
});

document.getElementById("closeDialogButton").addEventListener("click", () => taskDialog.close());
document.getElementById("cancelButton").addEventListener("click", () => taskDialog.close());

// Clic fuera de la ventana (en el fondo oscuro) la cierra
taskDialog.addEventListener("click", (event) => {
    if (event.target === taskDialog) {
        taskDialog.close();
    }
});

// ---------- Eventos de la pantalla ----------
searchInput.addEventListener("input", () => {
    searchText = searchInput.value;
    render();
});

newTaskButton.addEventListener("click", () => openCreateDialog());

for (const button of navButtons) {
    button.addEventListener("click", () => showView(button.dataset.view));
}

function changeMonth(step) {
    shownMonth = new Date(shownMonth.getFullYear(), shownMonth.getMonth() + step, 1);
    render();
}

document.getElementById("prevMonth").addEventListener("click", () => changeMonth(-1));
document.getElementById("nextMonth").addEventListener("click", () => changeMonth(1));
document.getElementById("todayButton").addEventListener("click", () => {
    shownMonth = new Date(today.getFullYear(), today.getMonth(), 1);
    render();
});

// Añadir rápido (Inbox): abre el formulario con el nombre ya escrito,
// así la tarea pasa por las mismas validaciones que cualquier otra.
quickAddForm.addEventListener("submit", (event) => {
    event.preventDefault();
    openCreateDialog(todayKey(), quickAddInput.value.trim());
    quickAddInput.value = "";
});

// ---------- Inicio ----------
// Agrega los estados al select (el primero, "Selecciona un estado", ya está en el HTML)
for (const estado of ESTADOS) {
    const option = el("option", "", estado.label);
    option.value = estado.value;
    estadoSelect.append(option);
}

showView("board");
document.addEventListener("DOMContentLoaded", loadTasks);

