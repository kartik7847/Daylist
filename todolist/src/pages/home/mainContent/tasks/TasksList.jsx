import { useState, useRef } from "react";
import { TaskDialog } from "./TaskDialog";
import { TaskRow } from "./TaskRow";
import { useContext } from "react";
import { TasksContext } from "../../TasksContext";

export function TasksList({filter}) {
  const {tasks,setTasks} = useContext(TasksContext);
  const [input, setInput] = useState('');
  const visibleTasks = tasks.filter(task => {
    if (filter === 'all') {
      return true;
    }
    if (filter === 'active') {
      return !task.status;
    }
    return task.status;
  });
  function taskStatus(id) {
    setTasks(prev =>
      prev.map(task =>
        task.id === id
          ? { ...task, status: !task.status }
          : task
      )
    )
  }
  const dialogRef = useRef(null);
  const [taskToDelete, setTaskToDelete] = useState(null);
  const editInputRef = useRef(null);

  return (
    <section className='tasks-container'>
      {tasks.length === 0 ? (
        <span className='d-flex align-items-center justify-content-center' style={{height:'200px'}}>Add one task to get started.</span>
      ) : visibleTasks.length === 0 ? (
        <span style={{height:'200px',display:'flex',justifyContent:'center',alignItems:'center'}}>No tasks match this filter.</span>
      ) : visibleTasks.map((task, index) => (
        <TaskRow
          key={task.id}
          task={task}
          isLast={index === visibleTasks.length - 1}
          onToggle={() => taskStatus(task.id)}
          onEdit={() => {
            setTaskToDelete(task);
            setInput(task.task);
            dialogRef.current.showModal();
            editInputRef.current.focus();
          }}
        />
      ))}
      <TaskDialog dialogRef={dialogRef} editInputRef={editInputRef} input={input} setInput={setInput} setTasks={setTasks} taskToDelete={taskToDelete} />
    </section>
  )
}