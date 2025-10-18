import React, { useState } from 'react';

const TaskManager = () => {
  const [tasks, setTasks] = useState([]);
  const [taskInput, setTaskInput] = useState('');
  const [selectedLevel, setSelectedLevel] = useState('easy'); // по умолчанию 'easy'

  const handleAddTask = (e) => {
    e.preventDefault();
    if (taskInput.trim() === '') return;

    const newTask = {
      id: Date.now(),
      text: taskInput,
      level: selectedLevel,
    };

    setTasks([...tasks, newTask]);
    setTaskInput('');
    setSelectedLevel('easy'); // сбросить на easy после добавления
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial' }}>
      <h2>Add a New Task</h2>
      <form onSubmit={handleAddTask}>
        <input
          type="text"
          value={taskInput}
          onChange={(e) => setTaskInput(e.target.value)}
          placeholder="Enter your task"
          style={{ marginRight: '10px', padding: '5px' }}
        />
        <select
          value={selectedLevel}
          onChange={(e) => setSelectedLevel(e.target.value)}
          style={{ marginRight: '10px', padding: '5px' }}
        >
          <option value="easy">Easy</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>
        <button type="submit" style={{ padding: '5px 10px' }}>
          Add Task
        </button>
      </form>

      <h3>Tasks List</h3>
      <ul style={{ listStyleType: 'none', padding: 0 }}>
        {tasks.map((task) => (
          <li
            key={task.id}
            style={{
              padding: '8px',
              margin: '5px 0',
              border: '1px solid #ccc',
              borderRadius: '4px',
              display: 'flex',
              justifyContent: 'space-between',
            }}
          >
            <span>{task.text}</span>
            <span
              style={{
                fontWeight: 'bold',
                color:
                  task.level === 'high'
                    ? 'red'
                    : task.level === 'medium'
                    ? 'orange'
                    : 'green',
              }}
            >
              {task.level.charAt(0).toUpperCase() + task.level.slice(1)}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default TaskManager;