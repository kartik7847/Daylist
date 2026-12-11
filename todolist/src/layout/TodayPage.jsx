import { Cardboard } from '../assets/svg';
import { Tasks } from '../components/tasks';
import { Progress } from '../components/progress';
import  dayjs  from 'dayjs'
import './TodayPage.css';

export function TodayPage({tasks,setTasks}) {
  const today = dayjs();
  return (
    <div className="today-page">
      <section className='contain'>
      <div className='top-section'>
        <span className='fw-bold'>Today</span>
        <span className='date'><i className="bi bi-calendar-check"></i>{today.format('dddd,MMMM D')}</span>
      </div>
      <div className='progress-section'>
        <div className='motivation-container'>
          <div>
            <div className='top-text'><i className='bi bi-star'></i> ONE THING AT A TIME</div>
            <div className='middle-text'>Make Today Count.</div>
            <div className='bottom-text'>Keep track of what matters, one task at a time.</div>
          </div>
          <Cardboard />
        </div>
      </div>
      <Progress tasks={tasks} setTasks={setTasks} />
      <div className='fw-bold fs-2 my-4'>
        Today's tasks
      </div>
      <Tasks tasks={tasks} setTasks={setTasks} />
    </section>
    </div>
  )
}