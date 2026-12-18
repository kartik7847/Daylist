import { Route, Routes } from 'react-router';
import { Homepage } from './pages/home/Homepage'
import { Schedule } from './pages/schedule/Schedule';
import { Sidebar } from './Layout/Sidebar';
import { useLocalStorage } from './utils/saveToStorage';
import { TasksContext } from './pages/home/TasksContext';

import './App.css'

function App() {
  const [tasks, setTasks] = useLocalStorage('task', []);
  const [schedule, setSchedule] = useLocalStorage('schedule', []);
  return (
    <TasksContext.Provider value={{ tasks, setTasks,schedule,setSchedule }}>
      <Routes>
        <Route element={<Sidebar />}>
          <Route index element={<Homepage />} />
          <Route path='schedule' element={<Schedule />} />
        </Route>
      </Routes>
    </TasksContext.Provider>
  )
}

export default App    