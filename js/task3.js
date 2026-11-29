/* import { validateTaskForm } from "./task1.js";
import { getTasks, createTask, updateTask, deleteTask } from "./api.js";

const form = document.getElementById("submit");
const taskContainer = document.getElementById("taskContainer");
const alertBox = document.getElementById("alertBox");

// Tareas que llegaron del backend. Se usa para dibujar y para completar.
let tasks = [];

function showError(message) {
    alertBox.innerHTML = "";

    const alert = document.createElement("div");
    alert.className = "alert alert-danger";
    alert.setAttribute("role", "alert");
    alert.textContent = message;

    alertBox.append(alert);
}

function clearError() {
    alertBox.innerHTML = "";
}

function createTaskCard(task) {
    const card = document.createElement("div");
    card.className = "card mb-3";
    card.style.maxWidth = "310px";
    card.dataset.id = task.id;

    const body = document.createElement("div");
    body.className = "card-body";

    const title = document.createElement("h5");
    title.className = "card-title";
    title.textContent = task.nombre;

    const description = document.createElement("p");
    description.textContent = task.descripcion;

    const assignee = document.createElement("p");
    assignee.textContent = "Asignado a: " + task.asignadoA;

    const date = document.createElement("p");
    date.textContent = "Entrega: " + task.fechaDeEntrega;

    const status = document.createElement("p");
    status.textContent = "Estado: " + task.estado;

    const id = document.createElement("p");
    id.textContent = "ID: " + task.id;

    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.className = "btn btn-delete";
    deleteButton.textContent = "Eliminar";

    deleteButton.addEventListener("click", async function () {
        clearError();
        try {
            await deleteTask(task.id);
            await loadTasks();
        } catch (error) {
            showError(error.message);
        }
    });

    const doneButton = document.createElement("button");
    doneButton.type = "button";
    doneButton.className = "btn btn-done done-button";
    doneButton.textContent = "Completada";

    const buttons = document.createElement("div");
    buttons.className = "d-flex gap-2 justify-content-center";
    buttons.append(deleteButton, doneButton);

    body.append(id, title, description, assignee, date, status, buttons);
    card.append(body);
    return card;
}

function renderTasks() {
    taskContainer.innerHTML = "";

    for (const task of tasks) {
        taskContainer.append(createTaskCard(task));
    }
}

// Pide las tareas al backend y las dibuja.
async function loadTasks() {
    try {
        tasks = await getTasks();
        renderTasks();
    } catch (error) {
        showError(error.message);
    }
}

form.addEventListener("submit", async function (event) {
    event.preventDefault();

    if (!validateTaskForm()) {
        return;
    }

    const task = {
        nombre: document.getElementById("fieldText").value.trim(),
        descripcion: document.getElementById("fieldTextarea").value.trim(),
        asignadoA: document.getElementById("fieldTextAsigned").value.trim(),
        fechaDeEntrega: document.getElementById("fieldTextFecha").value,
        estado: document.getElementById("fieldSelectEstado").value
    };

    clearError();
    try {
        await createTask(task);   // la pantalla solo se actualiza si el backend respondió bien
        await loadTasks();
        form.reset();
    } catch (error) {
        showError(error.message);
    }
});

// Un solo listener para el botón "Completada" (delegación de eventos)
taskContainer.addEventListener("click", async function (event) {
    if (event.target.classList.contains("done-button")) {
        const taskElement = event.target.closest(".card");
        const taskId = Number(taskElement.dataset.id);
        const task = tasks.find(t => t.id === taskId);

        clearError();
        try {
            await updateTask(taskId, { ...task, estado: "HECHO" });
            await loadTasks();
        } catch (error) {
            showError(error.message);
        }
    }
});

// Al cargar la página, trae las tareas desde la base de datos
document.addEventListener("DOMContentLoaded", loadTasks);

*/