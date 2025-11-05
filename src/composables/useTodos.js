import { ref } from 'vue'
import { todoService } from '../services/todoService.js'

export function useTodos() {
  const todos = ref([])
  const loading = ref(false)

  const loadTodos = async () => {
    loading.value = true
    try {
      todos.value = await todoService.getAll()
    } catch (error) {
      console.error('Error cargando tareas:', error)
    } finally {
      loading.value = false
    }
  }

  const addTodo = async (todoData) => {
    try {
      await todoService.create(todoData)
      await loadTodos()
    } catch (error) {
      console.error('Error creando tarea:', error)
    }
  }

  const updateTodo = async (id, todoData) => {
    try {
      await todoService.update(id, todoData)
      await loadTodos()
    } catch (error) {
      console.error('Error actualizando tarea:', error)
    }
  }

  const deleteTodo = async (id) => {
    try {
      await todoService.delete(id)
      await loadTodos()
    } catch (error) {
      console.error('Error eliminando tarea:', error)
    }
  }

  return {
    todos,
    loading,
    loadTodos,
    addTodo,
    updateTodo,
    deleteTodo
  }
}