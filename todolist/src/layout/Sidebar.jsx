import './Sidebar.css';
export function Sidebar({tasks}) {
  const completed = tasks.reduce((acc,task) => {
    return task.status ? acc + 1 : acc
  },0);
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
            viewBox="0 0 24 24" fill="none" stroke="#665A75"
            strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
            <path d="M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01" />
          </svg>
          <span className='today-task'>All tasks</span>
          <span className='task-count'>{tasks.length}</span>
        </button>
        <button className='btn'>
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18"
            viewBox="0 0 24 24" fill="none" stroke="#665A75"
            strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="8.5" />
            <path d="m8.5 12 2.2 2.2 4.8-4.8" />
          </svg> 
          <span className='today-task'>Completed</span>
          <span className='task-count'>{completed}</span>
        </button>
      </div>
    </div>
  )
}