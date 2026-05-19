import type { Task } from "../models/Task"

interface Props {
  task: Task
  onDelete: (id: number) => void
  onToggle: (id: number) => void
}

function TaskCard({ task, onDelete, onToggle }: Props) {
  return (
    <div className={`task-card ${task.completed ? 'done' : ''}`}>

      <button
        className={`check-btn ${task.completed ? 'done' : ''}`}
        onClick={() => onToggle(task.id)}
        aria-label={task.completed ? "Desmarcar" : "Completar"}
      >
        {task.completed && (
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
            <path d="M2 6l3 3 5-5" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        )}
      </button>

      <div className="task-text-wrap">
        <span className={`task-title ${task.completed ? 'done' : ''}`}>{task.title}</span>
        <span className={`task-status ${task.completed ? 'done' : ''}`}>
          {task.completed ? 'completada ♡' : 'pendiente'}
        </span>
      </div>

      <button
        className={`toggle-btn ${task.completed ? 'undo' : ''}`}
        onClick={() => onToggle(task.id)}
      >
        {task.completed ? 'deshacer' : 'listo'}
      </button>

      <button className="del-btn" onClick={() => onDelete(task.id)} aria-label="Eliminar">✕</button>
    </div>
  )
}

export default TaskCard