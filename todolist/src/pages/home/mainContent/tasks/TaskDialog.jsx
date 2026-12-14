
export function TaskDialog({ dialogRef, editInputRef, input, setInput, setTasks, taskToDelete }) {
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
  function removeTask(id) {
      setTasks(prev => prev.filter(task => task.id !== id));
      dialogRef.current.close();
    }
  
  return(
    <dialog ref={dialogRef}>
        <div className='d-flex align-items-center justify-content-between mb-4 fs-4'>
          <span>Edit task</span>
          <button onClick={() => dialogRef.current.close()} className='remove'>x</button>
        </div>
        <input
          ref={editInputRef}
          onKeyDown={(e) => handleEditEvent(e, taskToDelete?.id)}
          onChange={(e) => setInput(e.target.value)}
          value={input}
          className='dialog-form form-control'
        />
        <div className='d-flex justify-content-between mt-4'>
          <button onClick={() => removeTask(taskToDelete?.id)} className='delete-btn'>Delete task</button>
          <button onClick={() => saveEditTask(taskToDelete?.id)} className='save-btn'>Save changes</button>
        </div>
      </dialog>
  )
}