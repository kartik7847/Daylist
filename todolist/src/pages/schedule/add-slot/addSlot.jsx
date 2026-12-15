import './addSlot.css';

const AddSlot = () => {
  return(
    <form className='add-slot-container'>
      <h5 className='fw-bold mb-3'>Add a time slot</h5>
      <label className='add-time-slot-form'>
        Task name
        <br/>
        <input 
          placeholder='What are you planning ?'
          required
        />
      </label>
      <div className='d-flex gap-5'>
        <label className='timing'>
          Start time <br/>
          <input 
            type="time"/>
        </label>
        <label className='timing'>
          End time <br/>
          <input 
            type="time"/>
        </label>
      </div>
      <button
        type='button'
      >
        + Add to timetable
      </button>
    </form>
  )
}
export default AddSlot 