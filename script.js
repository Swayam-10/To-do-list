const taskInput = document.getElementById('taskInput');
const taskList = document.getElementById('taskList');
const emptyState = document.getElementById('emptyState');
const clearBtn = document.getElementById('clearBtn');
const totalTasksEl = document.getElementById('totalTasks');
const completedTasksEl = document.getElementById('completedTasks');

const STORAGE_KEY = 'todo_tasks';

function loadTasks() {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
}

function saveTasks(tasks) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

function renderTasks() {
    const tasks = loadTasks();
    taskList.innerHTML = '';

    if (tasks.length === 0) {
        emptyState.style.display = 'block';
        clearBtn.style.display = 'none';
        totalTasksEl.textContent = '0';
        completedTasksEl.textContent = '0';
        return;
    }

    emptyState.style.display = 'none';

    tasks.forEach((task, index) => {
        const li = document.createElement('li');
        li.className = `task-item ${task.completed ? 'completed' : ''}`;

        li.innerHTML = `
            <input 
                type="checkbox" 
                ${task.completed ? 'checked' : ''} 
                onchange="toggleTask(${index})"
            >
            <span class="task-text">${escapeHtml(task.text)}</span>
            <button class="delete-btn" onclick="deleteTask(${index})">Delete</button>
        `;

        taskList.appendChild(li);
    });

    updateStats(tasks);
}

function addTask() {
    const text = taskInput.value.trim();

    if (!text) {
        taskInput.focus();
        return;
    }

    const tasks = loadTasks();
    tasks.push({
        text: text,
        completed: false
    });

    saveTasks(tasks);
    taskInput.value = '';
    taskInput.focus();
    renderTasks();
}

function toggleTask(index) {
    const tasks = loadTasks();
    tasks[index].completed = !tasks[index].completed;
    saveTasks(tasks);
    renderTasks();
}

function deleteTask(index) {
    const tasks = loadTasks();
    tasks.splice(index, 1);
    saveTasks(tasks);
    renderTasks();
}

function clearCompleted() {
    const tasks = loadTasks();
    const remaining = tasks.filter(task => !task.completed);
    saveTasks(remaining);
    renderTasks();
}

function updateStats(tasks) {
    const total = tasks.length;
    const completed = tasks.filter(task => task.completed).length;

    totalTasksEl.textContent = total;
    completedTasksEl.textContent = completed;

    clearBtn.style.display = completed > 0 ? 'block' : 'none';
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

taskInput.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        addTask();
    }
});

renderTasks();