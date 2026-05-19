import type { Task } from '../models/Task'

const API_URL = 'http://127.0.0.1:8000/tasks'

export const fetchTasks = async (): Promise<Task[]> => {
  const response = await fetch(API_URL)

  if (!response.ok) {
    throw new Error('Error obteniendo tareas')
  }

  return response.json()
}

export const createTask = async (title: string) => {
  const response = await fetch(API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      title
    })
  })

  if (!response.ok) {
    throw new Error('Error creando tarea')
  }

  return response.json()
}

export const deleteTask = async (id: number) => {
  const response = await fetch(`${API_URL}/${id}`, {
    method: 'DELETE'
  })

  if (!response.ok) {
    throw new Error('Error eliminando tarea')
  }
}

export const toggleTask = async (id: number) => {
  const response = await fetch(`http://127.0.0.1:8000/tasks/${id}`, {
    method: 'PUT'
  })

  return response.json()
}