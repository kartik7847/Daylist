export function FilterButton({setFilter,filter}){
  
  return(
    <div className='box'>
        <button onClick={() => setFilter('all')} className={filter === 'all' ? 'tab-selected tab' : 'tab'}>ALL</button>
        <button onClick={() => setFilter('active')} className={filter === 'active' ? 'tab-selected tab' : 'tab'}>Active</button>
        <button onClick={() => setFilter('done')} className={filter === 'done' ? 'tab-selected tab' : 'tab'}>Done</button>
      </div>
  )
}