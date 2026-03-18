// src/components/AddTask.jsx
import React, { useState } from 'react';
import { useTodo } from '../context/TodoContext';

function AddTask() {
  const [text, setText] = useState('');
  const { addTask } = useTodo();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (text.trim() === '') return;
    
    addTask(text);
    setText('');
  };

  return (
    <form className="add-task-form" onSubmit={handleSubmit}>
      <input 
        type="text" 
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="O que vamos fazer hoje?"
      />
      <button type="submit">Adicionar</button>
    </form>
  );
}

export default AddTask;