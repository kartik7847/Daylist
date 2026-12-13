import { useEffect, useRef } from 'react';
import './tasks.css'
import { useState } from 'react';
export function Tasks({ tasks, setTasks }) {
  const inputRef = useRef(null);
  useEffect(() => {
    inputRef.current.focus();
  }, []);
  const [task, setTask] = useState('');
  function saveTask(e) {
    setTask(e.target.value);
  }
  function addTask() {
    const trimmedTask = task.trim();
    if (trimmedTask !== ''){
      setTasks(prev => [...prev, { task: trimmedTask, status: false, id: crypto.randomUUID() }]);
    }
    setTask('');
    inputRef.current.focus();
  }
  function handleEvent(e) {
    if (e.key === 'Enter' && task.trim() !== '') addTask();
  }
  function taskStatus(id) {
    setTasks(prev =>
      prev.map(task =>
        task.id === id
          ? { ...task, status: !task.status }
          : task
      )
    )
  }
  const [filter, setFilter] = useState('all');
  const visibleTasks = tasks.filter(task => {
    if (filter === 'all') {
      return true;
    }
    if (filter === 'active') {
      return !task.status;
    }
    return task.status;
  });
  function removeTask(id) {
    setTasks(prev => prev.filter(task => task.id !== id));
    dialogRef.current.close();
  }
  const dialogRef = useRef(null);
  const [taskToDelete, setTaskToDelete] = useState(null);
  const [input, setInput] = useState('');
  function saveEditTask(id) {
    if (input.trim() !== '') {
      setTasks(prev => prev.map(task =>
        task.id === id
          ? { ...task, task: input }
          : task))
      dialogRef.current.close();
    }
  }
  function handleEditEvent(e,id){
    if(e.key === 'Enter') {
      saveEditTask(id);
      e.preventDefault();
    }
  }
  const editInputRef = useRef(null);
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
          <span className='text-center my-auto'>Add one task to get started.</span>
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
              style={task.status ? { textDecoration: "line-through", color: "grey" } : {}}
              className='task-title'
            >
              {task.task}
            </span>
            <button
              onClick={() => {
                setTaskToDelete(task);
                setInput(task.task);
                dialogRef.current.showModal();
                editInputRef.current.focus();
              }}
              className='edit'>
              <i className="bi bi-three-dots"></i>
            </button>
          </div>
        ))}
        <dialog ref={dialogRef}>
          <div className='d-flex align-items-center justify-content-between mb-4 fs-4'>
            <span>Edit task</span>
            <button onClick={() => dialogRef.current.close()} className='remove'>x</button>
          </div>
          <input
            ref={editInputRef}
            onKeyDown={(e) => handleEditEvent(e,taskToDelete?.id)}
            onChange={(e) => setInput(e.target.value)}
            value={input}
            className='dialog-form form-control'
          />
          <div className='d-flex justify-content-between mt-4'>
            <button onClick={() => removeTask(taskToDelete?.id)} className='delete-btn'>Delete task</button>
            <button onClick={() => saveEditTask(taskToDelete?.id)} className='save-btn'>Save changes</button>
          </div>
        </dialog>
      </section>
    </>
  )
}
