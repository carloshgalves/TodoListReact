import React from 'react';
import { TodoProvider } from './context/TodoContext';
import Header from './components/Header';
import AddTask from './components/AddTask';
import Filter from './components/Filter';
import TaskList from './components/TaskList';
import './App.css';

function App() {
  return (

    <TodoProvider>
      <div className="container">
        <Header />
        
        <main>
          <AddTask />
          
          <Filter />
          
          
          <TaskList />
        </main>
        
        <footer style={{ marginTop: '20px', textAlign: 'center', fontSize: '0.8rem', color: '#888' }}>
          <p>Atividade 9 - Projeto Avançado de Software</p>
        </footer>
      </div>
    </TodoProvider>
  );
}

export default App;