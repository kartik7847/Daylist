import dayjs from "dayjs";
import './PageHeader.css';
import { TimetableArt } from "../../../assets/svg";

const PageHeader = () => {
  const today = dayjs();
  return (
    <>
      <div className='top-section'>
        <span className='fw-bold'>Schedule</span>
        <span className='date'><i className="bi bi-calendar-check"></i>{today.format('dddd,MMMM D')}</span>
      </div>
      <div className="hero">
        <div>
          <div className='top'><i className='bi bi-clock'></i> Daily planner</div>
          <div className='middle'>Timetable</div>
          <div className='bottom'>Give each task a time in your day.</div>
        </div>
        <TimetableArt />
      </div>
    </>
  )
}

export default PageHeader