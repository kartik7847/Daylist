import { Tasks } from './tasks/Tasks';
import { Progress } from './Progress';
import { TopContainer } from './TopContainer';
import './TodayPage.css';

export function TodayPage() {
  return (
    <div className="main-content">
        <TopContainer />
        <Progress />
        <Tasks />
    </div>
  )
}