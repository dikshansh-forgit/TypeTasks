import { addTask, advanceTask, completeTask, deleteTask, filterByStatus, countByStatus, } from "./model.js";
const FILTERS = ["all", "todo", "in-progress", "done"];
let tasks = [
    { id: 1, title: "Build TypeTasks data model", status: "done" },
    { id: 2, title: "Wire UI and deploy to GitHub Pages", status: "in-progress" },
];
let currentFilter = "all";
const formEl = document.getElementById("task-form");
const titleInput = document.getElementById("title");
const chipsEl = document.getElementById("chips");
const listEl = document.getElementById("list");
const statsEl = document.getElementById("stats");
const emptyStateEl = document.getElementById("empty-state");
formEl.addEventListener("submit", (event) => {
    event.preventDefault();
    const title = titleInput.value.trim();
    if (!title)
        return;
    tasks = addTask(tasks, title);
    titleInput.value = "";
    render();
});
function renderStats() {
    statsEl.innerHTML = "";
    const statuses = ["todo", "in-progress", "done"];
    for (const status of statuses) {
        const pill = document.createElement("span");
        pill.className = "stat-pill";
        pill.textContent = `${status}: ${countByStatus(tasks, status)}`;
        statsEl.appendChild(pill);
    }
}
function renderChips() {
    chipsEl.innerHTML = "";
    for (const option of FILTERS) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = option === currentFilter ? "chip active" : "chip";
        btn.textContent = option;
        btn.onclick = () => {
            currentFilter = option;
            render();
        };
        chipsEl.appendChild(btn);
    }
}
function renderTaskRow(task) {
    const li = document.createElement("li");
    li.className = "task";
    const titleSpan = document.createElement("span");
    titleSpan.className = task.status === "done" ? "task-title done" : "task-title";
    titleSpan.textContent = task.title;
    const badge = document.createElement("span");
    badge.className = `badge ${task.status}`;
    badge.textContent = task.status;
    li.append(titleSpan, badge);
    if (task.status !== "done") {
        const advanceBtn = document.createElement("button");
        advanceBtn.type = "button";
        advanceBtn.className = "action-btn";
        advanceBtn.textContent = "Advance";
        advanceBtn.onclick = () => {
            tasks = advanceTask(tasks, task.id);
            render();
        };
        const doneBtn = document.createElement("button");
        doneBtn.type = "button";
        doneBtn.className = "action-btn";
        doneBtn.textContent = "Done";
        doneBtn.title = "Mark done";
        doneBtn.onclick = () => {
            tasks = completeTask(tasks, task.id);
            render();
        };
        li.append(advanceBtn, doneBtn);
    }
    const delBtn = document.createElement("button");
    delBtn.type = "button";
    delBtn.className = "action-btn delete-btn";
    delBtn.textContent = "Delete";
    delBtn.title = "Delete task";
    delBtn.onclick = () => {
        tasks = deleteTask(tasks, task.id);
        render();
    };
    li.appendChild(delBtn);
    return li;
}
function render() {
    renderStats();
    renderChips();
    const visibleTasks = currentFilter === "all" ? tasks : filterByStatus(tasks, currentFilter);
    listEl.innerHTML = "";
    emptyStateEl.style.display = visibleTasks.length === 0 ? "block" : "none";
    for (const task of visibleTasks) {
        listEl.appendChild(renderTaskRow(task));
    }
}
render();
