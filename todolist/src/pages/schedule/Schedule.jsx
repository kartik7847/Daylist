import AddSlot from "./add-slot/addSlot"
import PageHeader from "./Page-header/PageHeader"
import Slot from "./slots/slots"

export function Schedule(){
  return (
    <div className="main-content">
      <PageHeader />
      <AddSlot />
      <Slot />
    </div>
  )
}