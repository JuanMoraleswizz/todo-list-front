<template>
  <div class="todo-list">
    <div v-if="loading" class="loading">Cargando...</div>
    <div v-else-if="todos.length === 0" class="empty">No hay tareas</div>
    <TodoItem
      v-else
      v-for="todo in todos"
      :key="todo.id"
      :todo="todo"
      @update="$emit('update', $event)"
      @delete="$emit('delete', $event)"
    />
  </div>
</template>

<script>
import TodoItem from './TodoItem.vue'

export default {
  name: 'TodoList',
  components: {
    TodoItem
  },
  props: {
    todos: {
      type: Array,
      required: true
    },
    loading: {
      type: Boolean,
      default: false
    }
  },
  emits: ['update', 'delete']
}
</script>

<style scoped>
.loading, .empty {
  text-align: center;
  padding: 20px;
  color: #666;
}
</style>