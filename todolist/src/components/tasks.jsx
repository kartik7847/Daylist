import { useEffect,useRef } from 'react';
import './tasks.css'
import { useState } from 'react';
export function Tasks({tasks,setTasks}){
  const inputRef = useRef(null);
  useEffect(() => {
    inputRef.current.focus();
  },[]);
  const [task,setTask] = useState('');
  function saveTask(e){
    setTask(e.target.value);
  }
  function addTask(){
    const trimmedTask = task.trim();
    if (trimmedTask === '') {
      alert('Please enter a task before adding!');
    } else {
      setTasks(prev => [...prev,{task: trimmedTask,status: false,id: crypto.randomUUID()}]);
    }
    setTask('');
    inputRef.current.focus();
  }
  function handleEvent(e){
    if(e.key === 'Enter' && task.trim() !== '') addTask();
  }
  function removeTask(id){
    setTasks(prev => prev.filter(task => task.id !== id));
  }
  function taskStatus(id){
    setTasks(prev => 
      prev.map(task => 
        task.id === id 
        ? {...task,status: !task.status }
        : task
      )
    )
  }
  const [filter,setFilter] = useState('all');
  const visibleTasks = tasks.filter(task => {
    if(filter === 'all'){
        return true;
    }
    if(filter === 'active'){
      return !task.status;
    }
      return task.status;
  });
  return (
    <>
      <div className='box'>
        <button onClick={() => setFilter('all')} className={filter === 'all' ? 'tab-selected tab' : 'tab'}>ALL</button>
        <button onClick={() => setFilter('active')} className={filter === 'active' ? 'tab-selected tab' : 'tab'}>Active</button>
        <button onClick={() => setFilter('done')} className={filter === 'done' ? 'tab-selected tab' : 'tab'}>Done</button>
      </div>
      <section className='add-task-container'>
        <input 
          ref={inputRef}
          onKeyDown={handleEvent}
          onChange={saveTask}
          value={task}
          placeholder='Add a new task...' 
          className='form-control' />
        <button 
          onClick={addTask}
          className='add-btn'>
            + Add task
        </button>
      </section>
      <section className='tasks-container'>
        {tasks.length === 0 ? (
          <span className='text-center my-auto'>No tasks here yet. Add one to get started.</span>
        ) : visibleTasks.length === 0 ? (
          <span className='text-center my-auto'>No tasks match this filter.</span>
        ) : visibleTasks.map(task => (
        <div key={task.id} className='task-row'>
          <input 
            checked={task.status}
            onChange={() => {
              taskStatus(task.id);
            }}
            className='form-check-input' 
            type="checkbox" 
          />
          <span 
            style={task.status ? {textDecoration: "line-through",color: "grey"} : {}}
            className='task-title'
          >
            {task.task}
          </span>
          <button 
            onClick={() => {
              removeTask(task.id);
            }}
            className='remove'>
              X
          </button>
        </div>
        ))}
      </section>
    </>
  )
}
