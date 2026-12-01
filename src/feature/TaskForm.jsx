import { useState } from 'react'

function TaskForm({ onAddTask }) {
  const [label, setLabel] = useState('')

  function handleSubmit(event) {
    event.preventDefault()
    onAddTask(label)
    setLabel('')
  }

  return (
    <form className="mt-3 mb-[18px] flex flex-wrap gap-4" onSubmit={handleSubmit}>
      <input
        className="h-[50px] min-w-0 flex-1 rounded-lg border border-[#d6d6d6] px-[14px] text-[16px] text-[#333] shadow-[0_1px_3px_rgb(0_0_0_/_8%)] placeholder:text-[#aaa]"
        onChange={(event) => setLabel(event.target.value)}
        placeholder="add details"
        value={label}
      />
      <button
        className="h-[50px] w-[100px] rounded-lg border-0 bg-[#0788ed] text-[16px] font-semibold text-white shadow-[0_2px_5px_rgb(0_105_205_/_20%)]"
        type="submit"
      >
        Add
      </button>
    </form>
  )
}

export default TaskForm