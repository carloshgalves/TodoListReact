import React, { createContext, useState, useContext } from 'react';

const TodoContext = createContext();

export function TodoProvider({ children }) {
  const [tasks, setTasks] = useState([
    { id: 1, text: "Estudar lógica de programação", completed: false }
  ]);
  
  const [filter, setFilter] = useState('todas');

  function addTask(taskText) {
    const newTask = { 
      id: Math.random(), 
      text: taskText, 
      completed: false 
    };

    const novaLista = [];
    for (let i = 0; i < tasks.length; i++) {
      novaLista.push(tasks[i]);
    }
    novaLista.push(newTask);
    
    setTasks(novaLista);
  }

  function toggleTask(id) {
    const listaAtualizada = [];
    
    for (let i = 0; i < tasks.length; i++) {
      let tarefa = tasks[i];
      
      if (tarefa.id === id) {
        const tarefaEditada = {
          id: tarefa.id,
          text: tarefa.text,
          completed: !tarefa.completed
        };
        listaAtualizada.push(tarefaEditada);
      } else {
        listaAtualizada.push(tarefa);
      }
    }
    
    setTasks(listaAtualizada);
  }

  function removeTask(id) {
    const listaNova = [];
    
    for (let i = 0; i < tasks.length; i++) {
      if (tasks[i].id !== id) {
        listaNova.push(tasks[i]);
      }
    }
    
    setTasks(listaNova);
  }

  const filteredTasks = [];
  for (let i = 0; i < tasks.length; i++) {
    const t = tasks[i];
    if (filter === 'concluidas' && t.completed) {
      filteredTasks.push(t);
    } else if (filter === 'pendentes' && !t.completed) {
      filteredTasks.push(t);
    } else if (filter === 'todas') {
      filteredTasks.push(t);
    }
  }

  return (
    <TodoContext.Provider value={{ 
      tasks, 
      filteredTasks, 
      addTask, 
      toggleTask, 
      removeTask, 
      filter, 
      setFilter 
    }}>
      {children}
    </TodoContext.Provider>
  );
}

export function useTodo() {
  return useContext(TodoContext);
}