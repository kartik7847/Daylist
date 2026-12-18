import { useContext } from 'react';
import { TasksContext } from '../pages/home/TasksContext';
import { Outlet,NavLink } from 'react-router';
import './Sidebar.css';

export function Sidebar() {
  const { tasks,schedule } = useContext(TasksContext);
  return (
    <>
      <div className='sidebar'>
        <div className="top-section">
          <span className='logo-container'>
            <i className='bi bi-check-square text-light'></i>
          </span>
          <span className='logo-text' >daylist.</span>
        </div>
        <div className='bottom-section'>
          <NavLink 
            to='/' 
            className={({isActive}) => isActive ? ' btn active' : 'btn'}
          >
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="shrink-0"><circle cx="12" cy="12" r="4"></circle><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"></path></svg>
            <span>Today</span>
            <span className='ms-auto'>{tasks.length}</span>
          </NavLink>
          <NavLink 
            to='/schedule' 
            className={({isActive}) => isActive ? 'btn active' : 'btn'}
          >
            <i className='bi bi-calendar'></i>
            <span>Schedule</span>
            <span className='ms-auto'>{schedule.length}</span>
          </NavLink>
        </div>
      </div>
      <Outlet />
    </>
  )
}