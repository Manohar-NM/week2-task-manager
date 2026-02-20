// Storage utilities for localStorage operations

class StorageManager {
    constructor(key = 'tasks') {
        this.key = key;
    }

    saveTasks(tasks) {
        try {
            localStorage.setItem(this.key, JSON.stringify(tasks));
            return true;
        } catch (error) {
            console.error('Error saving tasks to localStorage:', error);
            return false;
        }
    }

    loadTasks() {
        try {
            const tasks = localStorage.getItem(this.key);
            return tasks ? JSON.parse(tasks) : [];
        } catch (error) {
            console.error('Error loading tasks from localStorage:', error);
            return [];
        }
    }

    clearTasks() {
        try {
            localStorage.removeItem(this.key);
            return true;
        } catch (error) {
            console.error('Error clearing tasks:', error);
            return false;
        }
    }

    exportTasks(tasks) {
        const dataStr = JSON.stringify(tasks, null, 2);
        const dataBlob = new Blob([dataStr], { type: 'application/json' });
        const url = URL.createObjectURL(dataBlob);
        const link = document.createElement('a');
        link.href = url;
        link.download = 'tasks-backup.json';
        link.click();
    }
}

const storage = new StorageManager();
