import { useContext } from "react";
import { TasksContext } from "../../TasksContext";
import { useEffect,useRef } from "react";

export function AddTask({task,setTask}){
  const { setTasks } = useContext(TasksContext);
  const inputRef = useRef(null);
    useEffect(() => {
      inputRef.current.focus();
    }, []);
    function handleEvent(e) {
    if (e.key === 'Enter' && task.trim() !== '') addTask();
  }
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
  return(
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
  )
}