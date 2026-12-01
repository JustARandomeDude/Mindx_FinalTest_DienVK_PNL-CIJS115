import { useState } from 'react'
import TaskList from '../../feature/TaskList.jsx'

const STORAGE_KEY = 'todo-tasks'

function loadTasks() {
  const savedTasks = localStorage.getItem(STORAGE_KEY)
  return savedTasks ? JSON.parse(savedTasks) : []
}

function saveTasks(tasks) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
}

function CompletedTab() {
  const [tasks, setTasks] = useState(() => loadTasks().filter((task) => task.active === false))

  function toggleTask(id) {
    const updatedTasks = loadTasks().map((task) => {
      if (task.id === id) return { ...task, active: !task.active }
      return task
    })
    saveTasks(updatedTasks)
    setTasks(updatedTasks.filter((task) => task.active === false))
  }

  function deleteTask(id) {
    const allTasks = loadTasks()
    const task = allTasks.find((item) => item.id === id)
    

    const updatedTasks = allTasks.filter((item) => item.id !== id)
    saveTasks(updatedTasks)
    setTasks(updatedTasks.filter((item) => item.active === false))
  }

  function deleteAllTasks() {
    const updatedTasks = loadTasks().filter((task) => task.active !== false)
    saveTasks(updatedTasks)
    setTasks([])
  }

  return (
    <section>
      <TaskList
        tasks={tasks}
        onToggleTask={toggleTask}
        onDeleteTask={deleteTask}
        showDelete
      />
      <button
        className="mt-6 ml-auto block rounded border-0 bg-[#ff4050] px-4 py-[10px] text-[14px] text-white"
        onClick={deleteAllTasks}
        type="button"
      >
        Delete all
      </button>
    </section>
  )
}

export default CompletedTab