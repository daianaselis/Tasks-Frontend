# Tasks App (FastAPI + React)

Proyecto full stack simple de gestión de tareas.

---

## Tecnologías


### Frontend
- React + TypeScript
- Vite
- Fetch API
- Tailwind CSS (en configuración)

---

##  Funcionalidades

### Frontend
- Listar tareas
- Crear tareas
- Eliminar tareas
- Estado de loading
- Comunicación con API FastAPI

---

## Problemas resueltos durante el desarrollo

- Configuración de PostgreSQL y errores de autenticación
- Error de CORS entre frontend y backend
- Error de columnas en base de datos (title vs titulo)
- Configuración de Tailwind CSS con PostCSS
- Problemas con fetch y estados en React

---

##  Cómo correr el proyecto

### Backend
```bash
uvicorn main:app --reload