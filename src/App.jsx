import React, { useState } from 'react';
import { TaskProvider } from './context/TaskContext';
import TaskForm from './components/TaskForm';
import TaskSearch from './components/TaskSearch';
import TaskList from './components/TaskList';
import './App.css';

function App() {
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <TaskProvider>
      <div className="app">
        <header className="app-header">
          <h1 className="app-title">Task Manager</h1>
          <p className="app-subtitle">
            Built with React Hooks: useRef, useId, and useContext
          </p>
        </header>
        <main className="app-main">
          <TaskForm />
          <TaskSearch searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
          <TaskList searchQuery={searchQuery} />
        </main>
      </div>
    </TaskProvider>
  );
}

export default App;
