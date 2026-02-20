// Main Task Manager Application

class TaskManager {
    constructor(storageManager, uiManager) {
        this.storage = storageManager;
        this.ui = uiManager;
        this.tasks = this.storage.loadTasks();
        this.currentFilter = 'all';
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.render();
    }

    setupEventListeners() {
        // Add button click event
        if (this.ui.addBtn) {
            this.ui.addBtn.addEventListener('click', () => this.handleAddTask());
        }

        // Input field enter key event
        if (this.ui.taskInput) {
            this.ui.taskInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    this.handleAddTask();
                }
            });
        }
    }

    handleAddTask() {
        const text = this.ui.getInputValue();

        if (!Utils.isValidTask(text)) {
            this.ui.showNotification('Please enter a valid task (1-500 characters)', 'warning');
            return;
        }

        this.addTask(text);
        this.ui.clearInput();
        this.ui.focusInput();
    }

    addTask(text) {
        const task = {
            id: Utils.generateId(),
            text: text.trim(),
            completed: false,
            createdAt: Utils.getCurrentTimestamp(),
            priority: 'medium'
        };

        this.tasks.push(task);
        this.saveTasks();
        this.render();
        this.ui.showNotification('Task added successfully', 'success');
    }

    deleteTask(id) {
        this.tasks = this.tasks.filter(task => task.id !== id);
        this.saveTasks();
        this.render();
        this.ui.showNotification('Task deleted', 'info');
    }

    toggleComplete(id) {
        this.tasks = this.tasks.map(task =>
            task.id === id ? { ...task, completed: !task.completed } : task
        );
        this.saveTasks();
        this.render();
    }

    setFilter(filter) {
        this.currentFilter = filter;
        this.render();
        this.ui.updateFilterButtons(filter);
    }

    getFilteredTasks() {
        switch (this.currentFilter) {
            case 'active':
                return this.tasks.filter(task => !task.completed);
            case 'completed':
                return this.tasks.filter(task => task.completed);
            default:
                return this.tasks;
        }
    }

    saveTasks() {
        this.storage.saveTasks(this.tasks);
    }

    render() {
        const filteredTasks = this.getFilteredTasks();
        this.ui.renderTasks(filteredTasks);
        this.updateStats();
    }

    updateStats() {
        const total = this.tasks.length;
        const completed = this.tasks.filter(t => t.completed).length;
        this.ui.updateStats(total, completed);
    }

    clearAllTasks() {
        if (confirm('Are you sure you want to delete all tasks?')) {
            this.tasks = [];
            this.saveTasks();
            this.render();
            this.ui.showNotification('All tasks cleared', 'info');
        }
    }

    exportTasks() {
        this.storage.exportTasks(this.tasks);
        this.ui.showNotification('Tasks exported successfully', 'success');
    }
}

// Initialize task manager
const taskManager = new TaskManager(storage, ui);

// Global function for filter buttons
function setFilter(filter) {
    taskManager.setFilter(filter);
}
