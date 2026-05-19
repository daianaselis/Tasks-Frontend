import type { Task } from "../models/Task"

interface Props {
  task: Task
  onDelete: (id: number) => void
}

function TaskCard({ task, onDelete }: Props) {
  return (
    <div
      style={{
        border: '1px solid #ccc',
        borderRadius: '10px',
        padding: '16px',
        marginBottom: '12px'
      }}
    >
      <h3>{task.title}</h3>

      <p>
        Estado:{' '}
        {task.completed ? '✅ Completada' : '⏳ Pendiente'}
      </p>

      <button onClick={() => onDelete(task.id)}>
        Eliminar
      </button>
    </div>
  )
}

export default TaskCard