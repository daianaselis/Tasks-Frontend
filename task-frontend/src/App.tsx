import { useEffect, useState } from 'react'
import TaskCard from './components/taskCard'
import type { Task } from './models/Task'
import { fetchTasks, createTask, deleteTask, toggleTask } from './services/taskService'

function App() {
  const [tasks, setTasks] = useState<Task[]>([])
  const [title, setTitle] = useState('')
  const [loading, setLoading] = useState(true)

  const reload = async () => {
    const data = await fetchTasks()
    setTasks(data)
  }

  useEffect(() => {
    const init = async () => {
      try { setLoading(true); await reload() }
      catch (e) { console.error(e) }
      finally { setLoading(false) }
    }
    init()
  }, [])

  const handleCreate = async () => {
    if (!title.trim()) return
    try { await createTask(title); setTitle(''); await reload() }
    catch (e) { console.error(e) }
  }

  const handleDelete = async (id: number) => {
    try { await deleteTask(id); await reload() }
    catch (e) { console.error(e) }
  }

  const handleToggle = async (id: number) => {
    try { await toggleTask(id); await reload() }
    catch (e) { console.error(e) }
  }

  const pending = tasks.filter(t => !t.completed)
  const completed = tasks.filter(t => t.completed)

  return (
    <div className="app-wrapper">
      <div className="app-inner">

        <h1 className="app-title">mis cositas ✿</h1>
        <p className="app-subtitle">
          {pending.length} pendiente{pending.length !== 1 ? 's' : ''} · {completed.length} completada{completed.length !== 1 ? 's' : ''}
        </p>

        <div className="input-row">
          <input
            className="task-input"
            type="text"
            placeholder="agregar tarea nueva..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleCreate()}
          />
          <button className="add-btn" onClick={handleCreate}>+ agregar</button>
        </div>

        {loading ? (
          <div className="spinner">
            <div className="dot" /><div className="dot" /><div className="dot" />
          </div>
        ) : (
          <>
            {pending.length > 0 && (
              <div>
                <p className="section-label">pendientes</p>
                <div className="task-list">
                  {pending.map(task => (
                    <TaskCard key={task.id} task={task} onDelete={handleDelete} onToggle={handleToggle} />
                  ))}
                </div>
              </div>
            )}

            {completed.length > 0 && (
              <div>
                <p className="section-label">completadas</p>
                <div className="task-list">
                  {completed.map(task => (
                    <TaskCard key={task.id} task={task} onDelete={handleDelete} onToggle={handleToggle} />
                  ))}
                </div>
              </div>
            )}

            {tasks.length === 0 && (
              <div className="empty-state">
                <span>🎀</span>
                no hay tareas todavía
              </div>
            )}
          </>
        )}
      </div>
    </div>
  )
}

export default App