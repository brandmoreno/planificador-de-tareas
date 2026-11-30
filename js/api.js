
const API_URL = "https://planificador-de-tareas-backend-0ofw.onrender.com/api/tasks";
const JSON_HEADERS = { "Content-Type": "application/json" };


async function request(url, options) {
    let response;

    try {
        response = await fetch(url, options);
    } catch (error) {
        
        throw new Error("No se pudo conectar con el servidor. Verifica que el backend esté encendido.");
    }

    if (!response.ok) {
        let message = "Ocurrió un error inesperado (código " + response.status + ")";

        try {
           
            const data = await response.json();
            if (data.mensaje) {
                message = data.mensaje;
            }
            if (data.detalles) {
                message += ": " + Object.values(data.detalles).join(". ");
            }
        } catch (error) {
            
        }

        throw new Error(message);
    }

    // DELETE responde 204 (sin contenido)
    if (response.status === 204) {
        return null;
    }

    return await response.json();
}

// GET /api/tasks -> lista de tareas
export async function getTasks() {
    return await request(API_URL);
}

// POST /api/tasks -> tarea creada (con su id)
export async function createTask(task) {
    return await request(API_URL, {
        method: "POST",
        headers: JSON_HEADERS,
        body: JSON.stringify(task)
    });
}

// PUT /api/tasks/{id} -> tarea actualizada
export async function updateTask(id, task) {
    return await request(API_URL + "/" + id, {
        method: "PUT",
        headers: JSON_HEADERS,
        body: JSON.stringify(task)
    });
}

// DELETE /api/tasks/{id} -> sin contenido
export async function deleteTask(id) {
    return await request(API_URL + "/" + id, {
        method: "DELETE"
    });
}