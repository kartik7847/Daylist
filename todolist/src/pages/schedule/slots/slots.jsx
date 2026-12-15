import dayjs from 'dayjs';
import './slot.css';

const Slot = ({schedule}) => {
  const formatTime = (time) => {
  return dayjs(`2000-01-01T${time}`).format('h:mm A');
};
  return (
    <section className="slot">
      <h5 className='fw-bold'>Schedule</h5>
      {schedule.map(task => 
        <div key={task.id} className='schedule-row'>
        <label className='d-flex align-items-center gap-4'>
          <input className='form-check-input' type="checkbox" />
          <div className='schedule-info'>
            <div className='schedule-time'> {formatTime(task.startTime)} - {formatTime(task.endTime)}</div>
            <div className='schedule'>{task.task}</div>
          </div>
        </label>
        <button className='edit-schedule'>
          <i className="bi bi-three-dots"></i>
        </button>
      </div>
      )}
    </section>
  )
}

export default Slot;