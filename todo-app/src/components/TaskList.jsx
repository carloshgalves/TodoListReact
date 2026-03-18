import React from 'react';
import { useTodo } from '../context/TodoContext';
import TaskItem from './TaskItem';

function TaskList() {
  const { tasks } = useTodo();

  return (
    <ul className="task-list">
      {tasks.map(item => (
        <TaskItem key={item.id} task={item} />
      ))}
    </ul>
  );
}

export default TaskList;