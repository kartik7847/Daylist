import './Sidebar.css';

export function Sidebar() {
  return (
    <div className='sidebar'>
      <div className="top-section">
        <span className='logo-container'>
          <i className='bi bi-check-square text-light'></i>
        </span>
        <span className='logo-text' >daylist.</span>
      </div>
      <div className='bottom-section'>
        <button className='btn'>
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18"
            viewBox="0 0 24 24" fill="none" stroke="#5932A6"
            stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5" />
          </svg>
          <span className='today-task'>Today</span>
          <span className='task-count'>1</span>
        </button>
        <button className='btn'>
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18"
            viewBox="0 0 24 24" fill="none" stroke="#665A75"
            stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">
            <path d="M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01" />
          </svg>
          <span className='today-task'>All tasks</span>
          <span className='task-count'>1</span>
        </button>
        <button className='btn'>
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18"
            viewBox="0 0 24 24" fill="none" stroke="#665A75"
            stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="12" cy="12" r="8.5" />
            <path d="m8.5 12 2.2 2.2 4.8-4.8" />
          </svg> 
          <span className='today-task'>Completed</span>
          <span className='task-count'>0</span>
        </button>
      </div>
    </div>
  )
}