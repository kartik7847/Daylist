export function TaskRow({ task, onToggle, onEdit, isLast }) {
  return (
    <div className={`task-row${isLast ? ' last-task-row' : ''}`}>
      <input
        checked={task.status}
        onChange={onToggle}
        className='form-check-input'
        type="checkbox"
      />
      <span
        style={task.status ? { textDecoration: "line-through", color: "grey" } : {}}
        className='task-title'
      >
        {task.task}
      </span>
      <button onClick={onEdit} className='edit'>
        <i className="bi bi-three-dots"></i>
      </button>
    </div>
  )
}
