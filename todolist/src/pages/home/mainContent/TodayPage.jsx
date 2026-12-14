import { Tasks } from './tasks/Tasks';
import { Progress } from './Progress';
import { TopContainer } from './TopContainer';
import './TodayPage.css';

export function TodayPage({ tasks, setTasks }) {
  return (
    <div className="today-page">
      <section className='contain'>
        <TopContainer />
        <Progress tasks={tasks} setTasks={setTasks} />
        <div className='fw-bold fs-2 my-4'>
          Today's tasks
        </div>
        <Tasks tasks={tasks} setTasks={setTasks} />
      </section>
    </div>
  )
}