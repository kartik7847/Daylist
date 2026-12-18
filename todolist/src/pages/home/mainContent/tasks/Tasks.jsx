import { useState } from 'react';
import { FilterButton } from './FilterButton';
import { AddTask } from './AddTask';
import { TasksList } from './TasksList';
import './Tasks.css'
export function Tasks() {
  const [task, setTask] = useState('');
  const [filter, setFilter] = useState('all');

  return (
    <>
      <div className='fw-bold fs-2 my-4'>Today's tasks</div>
      <FilterButton filter={filter} setFilter={setFilter} />
      <AddTask task={task} setTask={setTask} />
      <TasksList filter={filter} />
    </>
  )
}
