export function addTask(tasks, title) {
    const nextId = tasks.reduce((max, task) => Math.max(max, task.id), 0) + 1;
    const newTask = {
        id: nextId,
        title,
        status: "todo",
    };
    return [...tasks, newTask];
}
export function completeTask(tasks, id) {
    return tasks.map((task) => task.id === id ? { ...task, status: "done" } : task);
}
export function filterByStatus(tasks, status) {
    return tasks.filter((task) => task.status === status);
}
export function advanceTask(tasks, id) {
    const nextStatus = {
        todo: "in-progress",
        "in-progress": "done",
        done: "done",
    };
    return tasks.map((task) => task.id === id ? { ...task, status: nextStatus[task.status] } : task);
}
export function deleteTask(tasks, id) {
    return tasks.filter((task) => task.id !== id);
}
export function countByStatus(tasks, status) {
    return filterByStatus(tasks, status).length;
}
