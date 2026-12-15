import { Route, Routes } from 'react-router';
import { Homepage } from './pages/home/Homepage'
import { Schedule } from './pages/schedule/Schedule';
import { Sidebar } from './Layout/Sidebar';
import { useEffect, useState } from "react";
import { TasksContext } from './pages/home/TasksContext';
import './App.css'

function App() {
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem('tasks');
    return saved ? JSON.parse(saved) : [];
  });
  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]);
  return (
    <TasksContext.Provider value={{ tasks, setTasks }}>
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