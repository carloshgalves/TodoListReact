import React from 'react';
import { useTodo } from '../context/TodoContext';

function TaskItem({ task }) {
  const { toggleTask, removeTask } = useTodo();

  return (
    <li className="task-item" style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0' }}>
      <div>
        <input 
          type="checkbox" 
          checked={task.completed} 
          onChange={() => toggleTask(task.id)}
        />
        <span style={{ textDecoration: task.completed ? 'line-through' : 'none', marginLeft: '10px' }}>
          {task.text}
        </span>
      </div>
      
      <button 
        onClick={() => removeTask(task.id)} 
        style={{ color: 'red', border: 'none', background: 'none', cursor: 'pointer' }}
      >
        Excluir
      </button>
    </li>
  );
}

export default TaskItem;