import { useState } from 'react';
import './addSlot.css';

const AddSlot = ({ setSchedule }) => {
  const [scheduleInput, setScheduleInput] = useState({
    task: '',
    startTime: '00:00',
    endTime: '00:00',
    status: false
  });
  function saveScheduleInput(e) {
    setScheduleInput(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }
  function saveSchedule(e) {
    e.preventDefault();
    if (scheduleInput.task.trim() === '') return;
    setSchedule(prev => [...prev, { ...scheduleInput, id: crypto.randomUUID() ,status: false }]);
  }

  return (
    <form onSubmit={saveSchedule} className='add-slot-container'>
      <h5 className='fw-bold mb-3'>Add a time slot</h5>
      <label className='add-time-slot-form'>
        Task name
        <br />
        <input
          onChange={(e) => saveScheduleInput(e)}
          name='task'
          value={scheduleInput.task}
          placeholder='What are you planning ?'
          required
        />
      </label>
      <div className='d-flex gap-5'>
        <label className='timing'>
          Start time <br />
          <input
            onChange={(e) => saveScheduleInput(e)}
            name='startTime'
            value={scheduleInput.startTime}
            type="time" />
        </label>
        <label className='timing'>
          End time <br />
          <input
            onChange={(e) => saveScheduleInput(e)}
            name='endTime'
            value={scheduleInput.endTime}
            type="time" />
        </label>
      </div>
      <button
        type='submit'
      >
        + Add to timetable
      </button>
    </form>
  )
}
export default AddSlot 