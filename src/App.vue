<template>
  <div id="app">
    <h1>Lista de Tareas</h1>
    
    <TodoForm @submit="handleAddTodo" />
    
    <TodoList 
      :todos="todos" 
      :loading="loading"
      @update="handleUpdateTodo"
      @delete="handleDeleteTodo"
    />
  </div>
</template>

<script>
import { onMounted } from 'vue'
import { useTodos } from './composables/useTodos.js'
import TodoForm from './components/TodoForm.vue'
import TodoList from './components/TodoList.vue'

export default {
  name: 'App',
  components: {
    TodoForm,
    TodoList
  },
  setup() {
    const { todos, loading, loadTodos, addTodo, updateTodo, deleteTodo } = useTodos()

    onMounted(() => {
      loadTodos()
    })

    const handleAddTodo = (todoData) => {
      addTodo(todoData)
    }

    const handleUpdateTodo = (id, todoData) => {
      updateTodo(id, todoData)
    }

    const handleDeleteTodo = (id) => {
      deleteTodo(id)
    }

    return {
      todos,
      loading,
      handleAddTodo,
      handleUpdateTodo,
      handleDeleteTodo
    }
  }
}
</script>

<style>
#app {
  max-width: 800px;
  margin: 0 auto;
  padding: 20px;
}

h1 {
  text-align: center;
  color: #333;
}
</style>