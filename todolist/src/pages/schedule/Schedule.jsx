import AddSlot from "./add-slot/addSlot"
import PageHeader from "./Page-header/PageHeader"
import Slot from "./slots/slots"
import { useContext } from "react"
import { TasksContext } from "../home/TasksContext"

export function Schedule(){
  const {schedule,setSchedule} = useContext(TasksContext);
  return (
    <div className="main-content">
      <PageHeader />
      <AddSlot setSchedule={setSchedule} />
      <Slot schedule={schedule} setSchedule={setSchedule} />
    </div>
  )
}