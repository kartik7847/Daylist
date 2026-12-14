import { Sidebar } from "../../components/sidebar/Sidebar";
import { TodayPage } from "./mainContent/TodayPage";
import { useEffect, useState } from "react";
export function Homepage() {
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem('tasks');
    return saved ? JSON.parse(saved) : [];
  });
  useEffect(() => {
    localStorage.setItem('tasks',JSON.stringify(tasks));
  },[tasks]);
  return (
    <>
      <Sidebar tasks={tasks} />
      <TodayPage tasks={tasks} setTasks={setTasks} />
    </>
  )
}