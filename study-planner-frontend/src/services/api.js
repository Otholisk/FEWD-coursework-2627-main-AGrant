const BASE_URL = "http://localhost:3000/api";

// reusable function to make API calls
const apiRequest = async (endpoint, token, options ={}) => {
    const response = await fetch(`${BASE_URL}${endpoint}`, {
        ...options,
        headers: {
            "Content-Type": "application/json",
            ...(token ? {Authorization: token} : {}),
            ...options.headers,
        },
    });
    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.error || "API request failed");
    }

    return data;
};

// User login
export const loginUser = async (creds) => {
    const response = await fetch(`${BASE_URL}/users/login`, {
        method: "POST",
        headers: {"Content-Type": "application/json",},
        body: JSON.stringify(creds),
    });
    const data = await response.json();
    if (!response.ok) {
        throw new Error(data.error || "Login failed");
    }
    return data;
};
// Get all tasks
export const getTasks = async (token) => {
    return await apiRequest("/tasks", token);
}

// Create task
export const createTask = async (token, task) => {
    return await apiRequest("/tasks", token, {
        method: "POST",
        body: JSON.stringify(task),
    });
};

// Update task
export const updateTask = async (token, id, task) => {
    return await apiRequest(`/tasks/${id}`, token, {
        method: "PUT",
        body: JSON.stringify(task),
    });
};

// Delete task
export const deleteTask = async (token, id) => {
    return await apiRequest(`/tasks/${id}`, token, {
        method: "DELETE",
    });
};

// Update task status
export const updateTaskStatus = async (token, id, status) => {
    return await apiRequest(`/tasks/${id}/status`, token, {
        method: "PATCH",
        body: JSON.stringify({status}),
    });
};