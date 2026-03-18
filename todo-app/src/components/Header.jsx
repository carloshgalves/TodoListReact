import React from 'react';
import { useTodo } from '../context/TodoContext';

function Header() {
  const { tasks } = useTodo();

  const completedTasks = tasks.filter(t => t.completed).length;

  return (
    <header className="header">
      <h1>Gerenciador de Tarefas</h1>
      <div className="status-bar">
        <p>Total: <strong>{tasks.length}</strong></p>
        <p>Concluídas: <strong>{completedTasks}</strong></p>
      </div>
    </header>
  );
}

export default Header;