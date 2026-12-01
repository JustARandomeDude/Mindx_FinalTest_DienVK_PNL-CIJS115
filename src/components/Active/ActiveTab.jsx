import { useState } from 'react'
import TaskForm from '../../feature/TaskForm.jsx'
import TaskList from '../../feature/TaskList.jsx'

const STORAGE_KEY = 'todo-tasks'

function loadTasks() {
  const savedTasks = localStorage.getItem(STORAGE_KEY)
  return savedTasks ? JSON.parse(savedTasks) : []
}

function saveTasks(tasks) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
}

function ActiveTab() {
  const [tasks, setTasks] = useState(() => loadTasks().filter((task) => task.active))

  function addTask(label) {
    const newTask = { id: crypto.randomUUID(), label, active: true }
    const updatedTasks = [...loadTasks(), newTask]
    saveTasks(updatedTasks)
    setTasks(updatedTasks.filter((task) => task.active))
  }

  function toggleTask(id) {
    const updatedTasks = loadTasks().map((task) => {
      if (task.id === id) return { ...task, active: !task.active }
      return task
    })
    saveTasks(updatedTasks)
    setTasks(updatedTasks.filter((task) => task.active))
  }

  return (
    <section>
      <TaskForm onAddTask={addTask} />
      <TaskList tasks={tasks} onToggleTask={toggleTask} />
    </section>
  )
}

export default ActiveTab