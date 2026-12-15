import './slot.css';

const Slot = () => {
  return (
    <section className="slot">
      <h5 className='fw-bold'>Schedule</h5>
      <div className='schedule-row'>
        <label className='d-flex align-items-center gap-4'>
          <input className='form-check-input' type="checkbox" />
          <div className='schedule-info'>
            <div className='schedule-time'>9:00 AM - 9:30 AM</div>
            <div className='schedule'>Take a 20 - minutes walk</div>
          </div>
        </label>
        <button className='edit-schedule'>
          <i className="bi bi-three-dots"></i>
        </button>
      </div>
    </section>
  )
}

export default Slot;