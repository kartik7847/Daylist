import '../../.././dialog.css'

export function TaskDialog({ dialogRef, editInputRef, input, setInput, setTasks, taskToDelete }) {
  function saveEditTask(e,id) {
    e.preventDefault();
    if (input.trim() === '') return;
    setTasks(prev => prev.map(task =>
      task.id === id
        ? { ...task, task: input.trim() }
        : task))
    dialogRef.current.close();
  }
  function removeTask(id) {
    setTasks(prev => prev.filter(task => task.id !== id));
    dialogRef.current.close();
  }

  return (
    <dialog ref={dialogRef}>
      <form onSubmit={(e) => saveEditTask(e,taskToDelete?.id)}>
        <div className='d-flex align-items-center justify-content-between mb-4 fs-4'>
          <span>Edit task</span>
          <button type="button" onClick={() => dialogRef.current.close()} className='remove'>x</button>
        </div>
        <input
          required
          ref={editInputRef}
          onChange={(e) => setInput(e.target.value)}
          value={input}
          className='dialog-form form-control'
        />
        <div className='d-flex justify-content-between mt-4'>
          <button type="button" onClick={() => removeTask(taskToDelete?.id)} className='delete-btn'>Delete task</button>
          <button type="submit" className='save-btn'>Save changes</button>
        </div>
      </form>
    </dialog>
  )
}