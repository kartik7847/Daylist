import AddSlot from "./add-slot/addSlot"
import PageHeader from "./Page-header/PageHeader"
import Slot from "./slots/slots"
import { useState } from "react"

export function Schedule(){
  const [schedule,setSchedule] = useState([]);
  return (
    <div className="main-content">
      <PageHeader />
      <AddSlot setSchedule={setSchedule} />
      <Slot schedule={schedule} />
    </div>
  )
}