// UI Manager for handling rendering and DOM updates

class UIManager {
    constructor() {
        this.taskList = document.getElementById('taskList');
        this.taskInput = document.getElementById('taskInput');
        this.addBtn = document.getElementById('addBtn');
        this.totalTasksEl = document.getElementById('totalTasks');
        this.completedTasksEl = document.getElementById('completedTasks');
        this.activeTasksEl = document.getElementById('activeTasks');
        this.filterBtns = document.querySelectorAll('.filter-btn');
    }

    renderTasks(tasks) {
        if (!this.taskList) return;

        this.taskList.innerHTML = tasks.map(task => `
            <li class="task-item ${task.completed ? 'completed' : ''}" data-id="${task.id}">
                <input type="checkbox" 
                       ${task.completed ? 'checked' : ''}
                       onchange="taskManager.toggleComplete(${task.id})"
                       aria-label="Mark task as ${task.completed ? 'incomplete' : 'complete'}">
                <span class="task-text">${Utils.sanitizeText(task.text)}</span>
                <button class="delete-btn" 
                        onclick="taskManager.deleteTask(${task.id})"
                        aria-label="Delete task">
                    Delete
                </button>
            </li>
        `).join('');
    }

    updateStats(total, completed) {
        const active = total - completed;

        if (this.totalTasksEl) this.totalTasksEl.textContent = total;
        if (this.completedTasksEl) this.completedTasksEl.textContent = completed;
        if (this.activeTasksEl) this.activeTasksEl.textContent = active;
    }

    clearInput() {
        if (this.taskInput) this.taskInput.value = '';
    }

    focusInput() {
        if (this.taskInput) this.taskInput.focus();
    }

    updateFilterButtons(activeFilter) {
        this.filterBtns.forEach(btn => {
            const filterValue = btn.getAttribute('onclick')?.match(/'([^']*)'/)?.[1];
            if (filterValue === activeFilter) {
                btn.classList.add('active');
            } else {
                btn.classList.remove('active');
            }
        });
    }

    showNotification(message, type = 'info') {
        // Optional: Create a notification system
        console.log(`[${type.toUpperCase()}] ${message}`);
    }

    getInputValue() {
        return this.taskInput ? this.taskInput.value : '';
    }

    disableAddButton(disabled = true) {
        if (this.addBtn) this.addBtn.disabled = disabled;
    }
}

const ui = new UIManager();
