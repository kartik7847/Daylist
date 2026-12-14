import { useState } from 'react';
import { FilterButton } from './FilterButton';
import { AddTask } from './AddTask';
import { TasksList } from './TasksList';
import './Tasks.css'
export function Tasks({ tasks, setTasks }) {
  const [task, setTask] = useState('');
  const [filter, setFilter] = useState('all');
  const [input, setInput] = useState('');

  return (
    <>
      <FilterButton filter={filter} setFilter={setFilter} />
      <AddTask task={task} setTask={setTask} setTasks={setTasks} />
      <TasksList tasks={tasks} setTasks={setTasks} filter={filter} setInput={setInput} input={input} />
    </>
  )
}
