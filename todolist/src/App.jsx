import { Route,Routes } from 'react-router';
import { Homepage } from './pages/home/Homepage'
import { Schedule } from './pages/schedule/Schedule';
import './App.css'

function App() {
  return (
    <Routes>
      <Route index element={<Homepage />} />
      <Route path='/schedule' element={<Schedule />} />
    </Routes>
  )
}

export default App