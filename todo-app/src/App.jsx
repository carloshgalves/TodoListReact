import { TodoProvider } from './context/TodoContext';
import Header from './components/Header';
import AddTask from './components/AddTask';
import TaskList from './components/TaskList';

function App() {
  return (
    <TodoProvider>
      <div className="app-container">
        <Header />
        <AddTask />
        <TaskList />
      </div>
    </TodoProvider>
  );
}

export default App;