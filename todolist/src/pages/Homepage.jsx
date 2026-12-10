import { Sidebar } from "../layout/Sidebar";
import { TodayPage } from "../layout/TodayPage";
import { useState } from "react";
export function Homepage() {
  const [tasks, setTasks] = useState([]);
  return (
    <>
      <Sidebar tasks={tasks} />
      <TodayPage tasks={tasks} setTasks={setTasks} />
    </>
  )
}