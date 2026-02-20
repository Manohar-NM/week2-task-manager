# Task Manager

A simple, elegant task management application built with HTML, CSS, and JavaScript.

## Features

- ✅ **Add Tasks** - Create new tasks with a single click
- ✅ **Mark Complete** - Toggle task completion status
- ✅ **Delete Tasks** - Remove tasks from your list
- ✅ **Filter Tasks** - View All, Active, or Completed tasks
- ✅ **Persistent Storage** - Tasks are saved to browser's localStorage
- ✅ **Statistics** - Track total, active, and completed tasks
- ✅ **Responsive Design** - Works on desktop and mobile devices
- ✅ **Modular Architecture** - Well-organized, maintainable code
- ✅ **Theme Support** - Built-in dark mode capabilities

## How to Use

1. Open `index.html` in your web browser
2. Enter a task description in the input field
3. Click "Add" or press Enter to create a task
4. Check the checkbox to mark a task as complete
5. Click "Delete" to remove a task
6. Use filter buttons to view specific task categories

## Technology Stack

- **HTML5** - Semantic structure
- **CSS3** - Styling with gradients and animations
- **JavaScript (ES6+)** - Modular task management
- **LocalStorage API** - Data persistence

## Project Structure

```
week2-task-manager/
├── index.html          # Main HTML file
├── css/
│   ├── style.css       # Main stylesheet
│   └── theme.css       # Theme variables and dark mode
├── js/
│   ├── app.js          # Main TaskManager class
│   ├── storage.js      # LocalStorage operations
│   ├── ui.js           # UI rendering and updates
│   └── utils.js        # Utility functions
├── README.md           # Project documentation
└── .gitignore          # Git configuration
```

## File Descriptions

### **index.html**
The main HTML file that structures the application. It references external CSS and JavaScript files.

### **css/style.css**
Contains all the main styling for:
- Layout and typography
- Component styling (buttons, inputs, task items)
- Animations and transitions
- Responsive design

### **css/theme.css**
Theme variables and additional styling options:
- CSS custom properties (--primary-color, etc.)
- Dark mode theme support
- Alternative color schemes

### **js/utils.js**
Utility functions including:
- `generateId()` - Create unique task IDs
- `formatDate()` - Format dates for display
- `sanitizeText()` - Prevent XSS attacks
- `isValidTask()` - Validate user input
- `sortByDate()` / `sortByPriority()` - Task sorting
- `debounce()` - Debounce function calls

### **js/storage.js**
LocalStorage management:
- `saveTasks()` - Save tasks to localStorage
- `loadTasks()` - Load tasks from localStorage
- `clearTasks()` - Clear all tasks
- `exportTasks()` - Export tasks as JSON

### **js/ui.js**
User interface management:
- `renderTasks()` - Display tasks on the page
- `updateStats()` - Update task statistics
- `updateFilterButtons()` - Update filter UI
- Input/output management

### **js/app.js**
Main application logic:
- `TaskManager` class - Core task management
- Event listener setup
- Task CRUD operations
- Filter management
- Application initialization

## Task Properties

Each task contains:
- `id` - Unique identifier (timestamp)
- `text` - Task description
- `completed` - Completion status (boolean)
- `createdAt` - Creation timestamp (ISO format)
- `priority` - Task priority level (medium by default)

## Filter System

- **All** - Shows all tasks
- **Active** - Shows only incomplete tasks
- **Completed** - Shows only finished tasks

## Data Persistence

Tasks are automatically saved to your browser's localStorage. Data persists even after:
- Closing the browser
- Refreshing the page
- Hard refresh (Ctrl+F5)

## Browser Compatibility

- Chrome/Edge (Latest)
- Firefox (Latest)
- Safari (Latest)
- Mobile browsers (iOS Safari, Chrome Android)

## Installation & Setup

### Option 1: Direct File Opening
Simply open `index.html` in your web browser.

### Option 2: Local Server (Recommended)
```bash
# Using Python 3
python -m http.server 8000

# Using Python 2
python -m SimpleHTTPServer 8000

# Using Node.js (with http-server package)
npx http-server
```

Then navigate to `http://localhost:8000`

## API Reference

### TaskManager Class

```javascript
// Add a new task
taskManager.addTask('Task description');

// Delete a task by ID
taskManager.deleteTask(taskId);

// Toggle task completion
taskManager.toggleComplete(taskId);

// Set filter (all, active, completed)
taskManager.setFilter('active');

// Get filtered tasks
const filtered = taskManager.getFilteredTasks();

// Clear all tasks
taskManager.clearAllTasks();

// Export tasks
taskManager.exportTasks();
```

## Contributing

Feel free to fork, modify, and improve this project!

## License

Open source - Feel free to use and modify for personal or commercial projects.

## Author

Created as part of Task Manager learning project (Week 2).

## Future Enhancements

- Task editing functionality
- Due date management
- Priority levels with visual indicators
- Local data backup/import
- Dark mode toggle button
- Task categories/tags
- Search functionality
- Undo/Redo operations

