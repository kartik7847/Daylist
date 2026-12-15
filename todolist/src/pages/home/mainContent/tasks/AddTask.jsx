import { useContext } from "react";
import { TasksContext } from "../../TasksContext";

export function AddTask({task,setTask}){
  const { setTasks } = useContext(TasksContext);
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
  }
  return(
    <section className='add-task-container'>
        <input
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