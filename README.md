# Task Manager - Standard Hooks

A modern Task Manager application built with React that demonstrates the use of three essential React hooks: `useRef`, `useId`, and `useContext`.

## Features

- ✅ **Add Tasks**: Create new tasks with a simple form
- ✅ **Complete Tasks**: Mark tasks as complete/incomplete with checkboxes
- ✅ **Delete Tasks**: Remove tasks from your list
- ✅ **Search Tasks**: Filter tasks by search query
- ✅ **Accessible**: Built with accessibility in mind using `useId` for proper ARIA labels
- ✅ **Global State**: Managed with `useContext` for efficient state sharing

## React Hooks Used

### 1. `useRef`
- **Location**: `src/components/TaskSearch.js`
- **Purpose**: Persists the input reference without causing re-renders
- **Usage**: Used to focus the search input after clearing the search query
- **Benefit**: Allows direct DOM manipulation without triggering component re-renders

```javascript
const inputRef = useRef(null);
// Later used to focus: inputRef.current.focus()
```

### 2. `useId`
- **Location**: `src/components/TaskForm.js`, `src/components/TaskItem.js`, `src/components/TaskSearch.js`
- **Purpose**: Generates unique IDs for accessibility and controlled components
- **Usage**: Creates stable IDs for form inputs and labels, ensuring proper ARIA associations
- **Benefit**: Prevents ID collisions and improves accessibility for screen readers

```javascript
const inputId = useId();
const labelId = useId();
// Used in: <label htmlFor={inputId} id={labelId}>
```

### 3. `useContext`
- **Location**: `src/context/TaskContext.js`
- **Purpose**: Provides global state management for tasks across the application
- **Usage**: Manages task list, add, toggle, and delete operations
- **Benefit**: Eliminates prop drilling and provides centralized state management

```javascript
const { tasks, addTask, toggleTask, deleteTask } = useTaskContext();
```

## Project Structure

```
Standard Hooks - Task Manager/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── TaskForm.js          # Form component with useId
│   │   ├── TaskForm.css
│   │   ├── TaskSearch.js        # Search component with useRef
│   │   ├── TaskSearch.css
│   │   ├── TaskList.js          # List component
│   │   ├── TaskList.css
│   │   ├── TaskItem.js          # Item component with useId
│   │   └── TaskItem.css
│   ├── context/
│   │   └── TaskContext.js       # Context with useContext
│   ├── App.js                   # Main app component
│   ├── App.css
│   ├── index.js                 # Entry point
│   └── index.css
├── package.json
├── .gitignore
└── README.md
```

## Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm start
```

3. Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

## Usage

1. **Adding Tasks**: Type a task description in the input field and click "Add Task"
2. **Completing Tasks**: Click the checkbox next to a task to mark it as complete
3. **Deleting Tasks**: Click the "×" button to remove a task
4. **Searching Tasks**: Type in the search box to filter tasks by name

## Technologies

- React 18.2.0
- React Hooks (useRef, useId, useContext)
- CSS3 (Modern styling with gradients and transitions)

## Key Concepts Demonstrated

- **useRef**: Persisting values without re-rendering, DOM manipulation
- **useId**: Generating unique IDs for accessibility, ARIA labels
- **useContext**: Global state management, avoiding prop drilling
- **Component Composition**: Building reusable, modular components
- **Accessibility**: Proper ARIA labels and semantic HTML

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is created for educational purposes to demonstrate React hooks usage.
