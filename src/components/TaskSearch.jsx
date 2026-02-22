import React, { useRef, useId } from 'react';
import './TaskSearch.css';

const TaskSearch = ({ searchQuery, setSearchQuery }) => {
  // useRef hook to persist the input reference without causing re-renders
  const inputRef = useRef(null);
  
  // useId hook for generating unique ID for accessibility
  const inputId = useId();
  const labelId = useId();

  const handleChange = (e) => {
    setSearchQuery(e.target.value);
  };

  const handleClear = () => {
    setSearchQuery('');
    // Focus the input after clearing using the ref
    if (inputRef.current) {
      inputRef.current.focus();
    }
  };

  return (
    <div className="task-search">
      <label htmlFor={inputId} id={labelId} className="task-search-label">
        Search Tasks
      </label>
      <div className="task-search-input-group">
        <input
          ref={inputRef}
          id={inputId}
          aria-labelledby={labelId}
          type="text"
          value={searchQuery}
          onChange={handleChange}
          placeholder="Search tasks..."
          className="task-search-input"
          aria-label="Search tasks"
        />
        {searchQuery && (
          <button
            type="button"
            onClick={handleClear}
            className="task-search-clear"
            aria-label="Clear search"
          >
            ×
          </button>
        )}
      </div>
    </div>
  );
};

export default TaskSearch;
