import React from 'react';
import { useTaskContext } from '../context/TaskContext';
import TaskItem from './TaskItem';
import './TaskList.css';

const TaskList = ({ searchQuery }) => {
  const { tasks } = useTaskContext();

  const filteredTasks = tasks.filter((task) =>
    task.text.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (tasks.length === 0) {
    return (
      <div className="task-list-empty">
        <p>No tasks yet. Add your first task above!</p>
      </div>
    );
  }

  if (filteredTasks.length === 0) {
    return (
      <div className="task-list-empty">
        <p>No tasks match your search query.</p>
      </div>
    );
  }

  return (
    <div className="task-list">
      <h2 className="task-list-title">
        Tasks ({filteredTasks.length} of {tasks.length})
      </h2>
      <ul className="task-list-items" role="list">
        {filteredTasks.map((task) => (
          <TaskItem key={task.id} task={task} />
        ))}
      </ul>
    </div>
  );
};

export default TaskList;
