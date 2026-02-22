import React, { useState, useId } from 'react';
import { useTaskContext } from '../context/TaskContext';
import './TaskForm.css';

const TaskForm = () => {
  const [taskText, setTaskText] = useState('');
  const { addTask } = useTaskContext();
  
  // useId hook for generating unique IDs for accessibility
  const inputId = useId();
  const labelId = useId();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (taskText.trim()) {
      addTask(taskText.trim());
      setTaskText('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="task-form">
      <label htmlFor={inputId} id={labelId} className="task-form-label">
        Add New Task
      </label>
      <div className="task-form-input-group">
        <input
          id={inputId}
          aria-labelledby={labelId}
          type="text"
          value={taskText}
          onChange={(e) => setTaskText(e.target.value)}
          placeholder="Enter task description..."
          className="task-form-input"
          aria-required="true"
        />
        <button type="submit" className="task-form-button">
          Add Task
        </button>
      </div>
    </form>
  );
};

export default TaskForm;
