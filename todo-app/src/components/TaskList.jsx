import React from 'react';
import { useTodo } from '../context/TodoContext';
import TaskItem from './TaskItem';

function TaskList() {
  const { filteredTasks } = useTodo(); 
  
  if (filteredTasks.length === 0) {
    return <p style={{ textAlign: 'center', marginTop: '20px', color: '#666' }}>Nenhuma tarefa encontrada.</p>;
  }

  return (
    <ul className="task-list">
      {filteredTasks.map(item => (
        <TaskItem key={item.id} task={item} />
      ))}
    </ul>
  );
}

export default TaskList;