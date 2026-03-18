import React from 'react';
import { useTodo } from '../context/TodoContext';

function TaskItem({ task }) {
  const { toggleTask } = useTodo();

  return (
    <li className="task-item">
      <input 
        type="checkbox" 
        checked={task.completed} 
        onChange={() => toggleTask(task.id)}
      />
      <span style={{ textDecoration: task.completed ? 'line-through' : 'none' }}>
        {task.text}
      </span>
    </li>
  );
}

export default TaskItem;