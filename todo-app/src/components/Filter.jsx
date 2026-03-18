import React from 'react';
import { useTodo } from '../context/TodoContext';

function Filter() {
  const { filter, setFilter } = useTodo();

  return (
    <div className="filter-container" style={{ margin: '15px 0', textAlign: 'center' }}>
      <button 
        onClick={() => setFilter('todas')} 
        style={{ fontWeight: filter === 'todas' ? 'bold' : 'normal', marginRight: '5px' }}
      >
        Todas
      </button>
      <button 
        onClick={() => setFilter('pendentes')} 
        style={{ fontWeight: filter === 'pendentes' ? 'bold' : 'normal', marginRight: '5px' }}
      >
        Pendentes
      </button>
      <button 
        onClick={() => setFilter('concluidas')} 
        style={{ fontWeight: filter === 'concluidas' ? 'bold' : 'normal' }}
      >
        Concluídas
      </button>
    </div>
  );
}

export default Filter;