import { useContext } from "react";
import { TasksContext } from "../../TasksContext";

export function AddTask({ task, setTask }) {
  const { setTasks } = useContext(TasksContext);
  function saveTask(e) {
    setTask(e.target.value);
  }
  function addTask(e) {
    e.preventDefault();
    if (task.trim() === '') return;
    setTasks(prev => [...prev, { task: task.trim(), status: false, id: crypto.randomUUID() }]);
    setTask('');
  }
  return (
    <form onSubmit={addTask} className='add-task-container'>
      <input
        onChange={saveTask}
        required
        value={task}
        placeholder='Add a new task...'
        className='form-control' />
      <button
        type="submit"
        className='add-btn'>
        + Add task
      </button>
    </form>
  )
}