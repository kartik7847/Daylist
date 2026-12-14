import { Cardboard } from '../../../assets/svg';
import dayjs from 'dayjs'
export function TopContainer() {
  const today = dayjs();
  return (
    <>
      <div className='top-section'>
        <span className='fw-bold'>Today</span>
        <span className='date'><i className="bi bi-calendar-check"></i>{today.format('dddd,MMMM D')}</span>
      </div>
      <div className='motivation-container'>
        <div>
          <div className='top-text'><i className='bi bi-star'></i> ONE THING AT A TIME</div>
          <div className='middle-text'>Make Today Count.</div>
          <div className='bottom-text'>Keep track of what matters, one task at a time.</div>
        </div>
        <Cardboard />
      </div>
    </>
  )
}