import dayjs from 'dayjs';
import Dialog from './dialog';
import { useRef, useState } from "react"
import './slot.css';

const Slot = ({ schedule, setSchedule }) => {
  const [input, setInput] = useState('');
  const formatTime = (time) => {
    return dayjs(`2000-01-01T${time}`).format('h:mm A');
  };
  const dialogRef = useRef(null);
  const [editTask, setEditTask] = useState(null);
  return (
    <section className="slot">
      <h5 className='fw-bold'>Schedule</h5>
      {schedule.map(task =>
        <div key={task.id} className='schedule-row'>
          <label className='d-flex align-items-center gap-4'>
            <input
              onChange={() => setSchedule(prev => 
                prev.map(item =>
                  item.id === task.id ? {...item,status: !task.status} : item
                )
              )}
              checked={task.status}
              className='form-check-input'
              type="checkbox"
            />
            <div className='schedule-info'>
              <div className='schedule-time'> {formatTime(task.startTime)} - {formatTime(task.endTime)}</div>
              <div
                style={task.status ? { textDecoration: 'line-through',color: 'grey' } : {}}
                className='schedule'
              >
                {task.task}
              </div>
            </div>
          </label>
          <button
            onClick={() => {
              setInput(task.task);
              setEditTask(task);
              dialogRef.current.showModal();
            }}
            className='edit-schedule'
          >
            <i className="bi bi-three-dots"></i>
          </button>
        </div>
      )}
      <Dialog setSchedule={setSchedule} dialogRef={dialogRef} editTask={editTask} input={input} setInput={setInput} />
    </section>
  )
}

export default Slot;