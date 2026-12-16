import AddSlot from "./add-slot/addSlot"
import PageHeader from "./Page-header/PageHeader"
import Slot from "./slots/slots"
import { useLocalStorage } from "../../utils/saveToStorage";
export function Schedule(){
  const [schedule,setSchedule] = useLocalStorage('schedule',[]);
  return (
    <div className="main-content">
      <PageHeader />
      <AddSlot setSchedule={setSchedule} />
      <Slot schedule={schedule} />
    </div>
  )
}