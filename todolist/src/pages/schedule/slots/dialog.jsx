import { useState } from 'react';
import '../.././dialog.css'

function Dialog({ setSchedule, dialogRef, editTask, input, setInput }) {
  function saveEditTask(e, id) {
    e.preventDefault();
    if (input.trim() === '') return;
    setSchedule(prev =>
      prev.map(task =>
        task.id === id ? { ...task, task: input ,startTime: saveEditTime.start ,endTime: saveEditTime.end} : task
      )
    )
    dialogRef.current.close();
  }
  function removeTask(id) {
    setSchedule(prev =>
      prev.filter(task =>
        task.id !== id
      )
    )
    dialogRef.current.close();
  }
  const [saveEditTime, setSaveEditTime] = useState({
    start: '00:00',
    end: '00:00'
  });
  return (
    <>
      <dialog ref={dialogRef}>
        <form onSubmit={(e) => {saveEditTask(e, editTask.id)}}>
          <div className='d-flex align-items-center justify-content-between mb-4 fs-4'>
            <span>Edit task</span>
            <button
              onClick={() => dialogRef.current.close()}
              type="button"
              className='remove'
            >
              x
            </button>
          </div>
          <input
            required
            onChange={(e) => setInput(e.target.value)}
            value={input}
            className='form-control dialog-form '
          />
          <div className='d-flex justify-content-between gap-4 mt-3'>
            <label className=''>
              <span className='fs'>Start time</span>
              <input
                onChange={(e) => setSaveEditTime(prev => ({ ...prev, start: e.target.value }))}
                value={saveEditTime.start}
                className='time'
                type="time"
              />
            </label>
            <label className=''>
              <span className='fs'>End time</span>
              <input
                onChange={(e) => setSaveEditTime(prev => ({ ...prev, end: e.target.value }))}
                value={saveEditTime.end}
                className='time'
                type="time"
              />
            </label>
          </div>
          <div className='d-flex justify-content-between mt-4'>
            <button
              onClick={() => removeTask(editTask.id)}
              type='button'
              className='delete-btn'
            >
              Delete task
            </button>
            <button
              className='save-btn'
            >
              Save changes
            </button>
          </div>
        </form>
      </dialog>
    </>
  )
}

export default Dialog