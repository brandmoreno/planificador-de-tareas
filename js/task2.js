/* export class TaskManager {
    constructor() {
        this.tasks = [];
        this.nextId = 1;
    }

    getAllTasks() {
        return this.tasks;
    }

    addTask(task) {
        task.id = this.nextId;
        this.tasks.push(task);
        this.nextId++;
    }

    getTaskById(taskId) {
        let foundTask;

        for (const task of this.tasks) {
            if (task.id === taskId) {
                foundTask = task;
            }
        }

        return foundTask;
    }

    getTasksWithStatus(status) {
        return this.tasks.filter(task => task.estado === status);
    }

    deleteTask(taskId) {
        this.tasks = this.tasks.filter(task => task.id !== taskId);
    }

    updateTask(taskId, status) {
        const task = this.tasks.find(task => task.id === taskId);
        if (task) {
            task.estado = status;
        }
    }

    assignTask(taskId, assignee) {
        const task = this.tasks.find(task => task.id === taskId);
        if (task) {
            task.asignadoA = assignee;
        }
    }
    save() {
    const tasksJson = JSON.stringify(this.tasks);
    localStorage.setItem("tasks", tasksJson);
    localStorage.setItem("nextId", String(this.nextId));
}

load() {
    const savedTasks = localStorage.getItem("tasks");
    if (savedTasks) {
        this.tasks = JSON.parse(savedTasks);
    }

    const savedId = localStorage.getItem("nextId");
    if (savedId) {
        this.nextId = Number(savedId);
    }
}
}

*/