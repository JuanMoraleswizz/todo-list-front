# Todo List Frontend

Aplicación Vue.js que consume la API de tareas en http://localhost:8080

## Instalación

```bash
npm install
```

## Desarrollo

### Local
```bash
npm run dev
```

### Docker
```bash
# Con Docker Compose
docker-compose up

# O con Docker directamente
docker build -t todo-frontend .
docker run -p 3000:3000 todo-frontend
```

La aplicación estará disponible en http://localhost:3000

## Funcionalidades

- ✅ Listar todas las tareas
- ✅ Crear nueva tarea
- ✅ Editar tarea existente
- ✅ Marcar como completada/pendiente
- ✅ Eliminar tarea

## Estructura de la API

La aplicación consume los siguientes endpoints:
- GET /todos - Obtener todas las tareas
- POST /todos - Crear nueva tarea
- PUT /todos/{id} - Actualizar tarea
- DELETE /todos/{id} - Eliminar tarea