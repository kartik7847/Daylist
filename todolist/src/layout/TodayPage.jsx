import { Cardboard } from '../assets/svg';
import './TodayPage.css';

export function TodayPage() {
  return (
    <div className="today-page">
      <div className='top-section'>
        <span className='fw-bold'>Today</span>
        <span className='date'><i className="bi bi-calendar-check"></i>Thursday,December 10</span>
      </div>
      <div className='progress-section'>
        <div className='motivation-container'>
          <div>
            <div className='top-text'><i className='bi bi-star'></i> ONE THING AT A TIME</div>
            <div className='middle-text'>Make today Count.</div>
            <div className='bottom-text'>Keep track of what matters, one task at a time.</div>
          </div>
          <Cardboard />
        </div>
      </div>
      <section className='progress-container'>
        <div className='progress-container-left'>
          <span className='check-icon-container'><i className='bi bi-check-circle'></i></span>
          <div className='daily-progress'>
            <span className='progress-text'>Daily progress</span>
            <span className='counter-text'>2 of 5 tasks completed</span>
          </div>
        </div>
        <div className='progress-container-right'>
          <div className='progress'></div>
          <div className='progress-percentage'>40%</div>
        </div>    
      </section>
      <div className='fw-bold fs-2 my-4'>
        Todays tasks
      </div>
      <section className='add-task-container'>
        <input placeholder='Add a new task...' className='form-control' />
        <button className='add-btn'>+ Add task</button>
      </section>
      <div className='tasks-container'>
        <div className='task-row'>
          <input className='form-check-input' type="checkbox" />
          <span className='task-title'>Send feedback on the homepage designs</span>
          <button className='remove'>X</button>
        </div>
      </div>
    </div>
  )
}