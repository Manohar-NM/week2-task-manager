// Utility functions

class Utils {
    // Generate unique ID using timestamp
    static generateId() {
        return Date.now();
    }

    // Get current timestamp in ISO format
    static getCurrentTimestamp() {
        return new Date().toISOString();
    }

    // Format date for display
    static formatDate(dateString) {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric'
        });
    }

    // Sanitize text to prevent XSS
    static sanitizeText(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    // Validate task text
    static isValidTask(text) {
        return text && text.trim().length > 0 && text.trim().length <= 500;
    }

    // Sort tasks by date
    static sortByDate(tasks, order = 'desc') {
        return [...tasks].sort((a, b) => {
            const timeA = new Date(a.createdAt).getTime();
            const timeB = new Date(b.createdAt).getTime();
            return order === 'desc' ? timeB - timeA : timeA - timeB;
        });
    }

    // Sort tasks by priority
    static sortByPriority(tasks) {
        const priorityOrder = { high: 1, medium: 2, low: 3 };
        return [...tasks].sort((a, b) => {
            return priorityOrder[a.priority] - priorityOrder[b.priority];
        });
    }

    // Debounce function
    static debounce(func, delay) {
        let timeoutId;
        return function(...args) {
            clearTimeout(timeoutId);
            timeoutId = setTimeout(() => func(...args), delay);
        };
    }
}
