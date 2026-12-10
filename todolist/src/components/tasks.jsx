import { useState } from 'react';
export function Tasks({tasks,setTasks}){
  const [task,setTask] = useState('');
  function saveTask(e){
    setTask(e.target.value);
  }
  function addTask(){
    task.value.trim() !== '' ?
    setTasks(prev => [...prev,{task: task,status: false ,id: crypto.randomUUID()}]);
    : alert('"Please enter a task before adding!"');
    setTask('');
  }
  function removeTask(id){
    const filtered = tasks.filter(task => task.id != id);
    setTasks(filtered);
  }
  function taskStatus(id,e){
    setTasks(prev => 
      prev.map(task => 
        task.id === id 
        ? {...task,status: e.target.checked }
        : task
      )
    )
  }
  return (
    <>
      <section className='add-task-container'>
        <input 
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
        { tasks.length === 0 ? (<span className='text-center my-auto'>No tasks here yet. Add one to get started.</span>) : tasks.map(task => (
        <div key={task.id} className='task-row'>
          <input 
            checked={task.status}
            onChange={(e) => {
              taskStatus(task.id,e);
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
