function TaskList({ tasks, onToggleTask, onDeleteTask, showDelete = false }) {
  function renderTasks() {
    return tasks.map((task) => (
      <li className="flex min-h-6 items-center justify-between text-[18px]" key={task.id}>
        <label className="flex items-center gap-2">
          <input
            checked={!task.active}
            className="m-0 h-5 w-5 accent-[#0788ed]"
            onChange={() => onToggleTask(task.id)}
            type="checkbox"
          />
          <span className="relative inline-block">
            {task.label}
            {!task.active && (
              <span
                className="pointer-events-none absolute top-[55%] right-0 left-0 h-px bg-current"
              />
            )}
          </span>
        </label>
        {showDelete && (
          <button
            className="grid h-6 w-6 place-items-center border-0 bg-transparent p-1 text-[#bdbdbd]"
            onClick={() => onDeleteTask(task.id)}
            type="button"
          >
            <div
              className="h-4 w-4 fill-none stroke-current [stroke-linecap:round] [stroke-linejoin:round] [stroke-width:1.5]"
              viewBox="0 0 16 16"
            >
              <path d="M3 4h10M6 4V2.8h4V4m1 0-.5 9H5.5L5 4m2 2v5m2-5v5" />
            </div>
          </button>
        )}
      </li>
    ))
  }

  return (
    <ul className={`grid list-none p-0 ${showDelete ? 'mt-0 mb-0 gap-[11px] pt-0.5' : 'm-0 gap-3'}`}>
      {renderTasks()}
    </ul>
  )
}

export default TaskList
