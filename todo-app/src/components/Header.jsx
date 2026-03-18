import React from 'react';
import { useTodo } from '../context/TodoContext';

function Header() {
  const { tasks } = useTodo();

  let concluidas = 0;
  for (let i = 0; i < tasks.length; i++) {
    if (tasks[i].completed === true) {
      concluidas++;
    }
  }

  return (
    <header className="header">
      <h1>Gerenciador de Tarefas</h1>
      <div className="status-bar">
        <p>Total: <strong>{tasks.length}</strong></p>
        <p>Concluídas: <strong>{concluidas}</strong></p>
      </div>
    </header>
  );
}

export default Header;