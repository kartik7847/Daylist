import { Sidebar } from "../../components/sidebar/Sidebar";
import { TodayPage } from "./mainContent/TodayPage";
import { useEffect, useState } from "react";
import { TasksContext } from "./TasksContext";
export function Homepage() {
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem('tasks');
    return saved ? JSON.parse(saved) : [];
  });
  useEffect(() => {
    localStorage.setItem('tasks',JSON.stringify(tasks));
  },[tasks]);
  return (
    <TasksContext.Provider value={{tasks,setTasks}}>
      <Sidebar />
      <TodayPage />
    </TasksContext.Provider>
  )
}