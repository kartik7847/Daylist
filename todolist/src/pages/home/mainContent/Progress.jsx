import { useContext } from "react";
import { TasksContext } from "../TasksContext";

export function Progress(){
  const {tasks} = useContext(TasksContext);
  const leftTask = tasks.reduce((acc,task) => {
    return task.status ? acc + 1 : acc;
  },0)
  const progress = tasks.length === 0 ? (0).toFixed(2) : ((leftTask / tasks.length) * 100).toFixed(2);
  return (
    <section className='progress-container'>
        <div className='progress-container-left'>
          <span className='check-icon-container'><i className='bi bi-check-circle'></i></span>
          <div className='daily-progress'>
            <span className='progress-text'>Daily progress</span>
            <span className='counter-text'>{leftTask} of {tasks.length} tasks completed</span>
          </div>
        </div>
        <div className='progress-container-right'>
          <div className='progress'>
            <div 
              className="progress-bar"
              style={{
                width: `${progress}%`,
                transition: '1s',
                backgroundColor: "#7448C7"
              }}
            >
            </div>
          </div>
          <div className='progress-percentage'>{progress}%</div>
        </div>    
      </section>
  )
}