import React, { useId } from 'react';
import { useTaskContext } from '../context/TaskContext';
import './TaskItem.css';

const TaskItem = ({ task }) => {
  const { toggleTask, deleteTask } = useTaskContext();
  
  // useId hook for generating unique IDs for checkbox accessibility
  const checkboxId = useId();

  return (
    <li className={`task-item ${task.completed ? 'task-item-completed' : ''}`}>
      <div className="task-item-content">
        <input
          id={checkboxId}
          type="checkbox"
          checked={task.completed}
          onChange={() => toggleTask(task.id)}
          className="task-item-checkbox"
          aria-label={`Mark "${task.text}" as ${task.completed ? 'incomplete' : 'complete'}`}
        />
        <label htmlFor={checkboxId} className="task-item-text">
          {task.text}
        </label>
      </div>
      <button
        onClick={() => deleteTask(task.id)}
        className="task-item-delete"
        aria-label={`Delete task "${task.text}"`}
      >
        ×
      </button>
    </li>
  );
};

export default TaskItem;
