import { Tasks } from './tasks/Tasks';
import { Progress } from './Progress';
import { TopContainer } from './TopContainer';
import './TodayPage.css';

export function TodayPage() {
  return (
    <div className="today-page">
      <section className='contain'>
        <TopContainer />
        <Progress />
        <Tasks />
      </section>
    </div>
  )
}