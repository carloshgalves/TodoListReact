import React, { createContext, useState, useContext } from 'react';

const TodoContext = createContext();

export function TodoProvider({ children }) {
  const [tasks, setTasks] = useState([
    { id: 1, text: "Exemplo de tarefa acadêmica", completed: false }
  ]);

  const addTask = (taskText) => {
    const newTask = {
      id: Math.random(),
      text: taskText,
      completed: false
    };
    setTasks([...tasks, newTask]);
  };

  const toggleTask = (id) => {
    const updatedTasks = tasks.map(t => {
      if (t.id === id) {
        return { ...t, completed: !t.completed };
      }
      return t;
    });
    setTasks(updatedTasks);
  };

  const totalTasks = tasks.length;

  return (
    <TodoContext.Provider value={{ tasks, addTask, toggleTask, totalTasks }}>
      {children}
    </TodoContext.Provider>
  );
}

export function useTodo() {
  return useContext(TodoContext);
}