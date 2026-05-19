import { useEffect, useState } from 'react'
import TaskCard from './components/componentCard'
import type { Task } from './models/Task'
import {
  fetchTasks,
  createTask,
  deleteTask
} from './services/taskService'

function App() {
  const [tasks, setTasks] = useState<Task[]>([])
  const [title, setTitle] = useState('')
  const [loading, setLoading] = useState(true)

  const loadTasks = async () => {
    try {
      setLoading(true)

      const data = await fetchTasks()

      setTasks(data)
    } catch (error) {
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

useEffect(() => {
  const getTasks = async () => {
    try {
      setLoading(true)

      const data = await fetchTasks()

      setTasks(data)
    } catch (error) {
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

  getTasks()
}, [])

  const handleCreateTask = async () => {
    if (!title.trim()) return

    try {
      await createTask(title)

      setTitle('')

      loadTasks()
    } catch (error) {
      console.error(error)
    }
  }

  const handleDeleteTask = async (id: number) => {
    try {
      await deleteTask(id)

      loadTasks()
    } catch (error) {
      console.error(error)
    }
  }

  return (
    <div
      style={{
        maxWidth: '600px',
        margin: '0 auto',
        padding: '20px'
      }}
    >
      <h1>Tasks App 🚀</h1>

      <div
        style={{
          display: 'flex',
          gap: '10px',
          marginBottom: '20px'
        }}
      >
        <input
          type='text'
          placeholder='Nueva tarea'
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          style={{
            flex: 1,
            padding: '10px'
          }}
        />

        <button onClick={handleCreateTask}>
          Crear
        </button>
      </div>

      {loading ? (
        <p>Cargando tareas...</p>
      ) : (
        tasks.map((task) => (
          <TaskCard
            key={task.id}
            task={task}
            onDelete={handleDeleteTask}
          />
        ))
      )}
    </div>
  )
}

export default App