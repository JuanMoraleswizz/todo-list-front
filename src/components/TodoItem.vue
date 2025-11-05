<template>
  <div class="todo-item">
    <div v-if="!isEditing">
      <h3>{{ todo.title }}</h3>
      <p>{{ todo.description }}</p>
      <p class="status">Estado: {{ todo.completed ? 'Completada' : 'Pendiente' }}</p>
      <div class="actions">
        <button @click="toggleComplete" class="toggle-btn">
          {{ todo.completed ? 'Marcar Pendiente' : 'Completar' }}
        </button>
        <button @click="startEdit" class="edit-btn">Editar</button>
        <button @click="handleDelete" class="delete-btn">Eliminar</button>
      </div>
    </div>
    
    <div v-else class="edit-form">
      <input v-model="editForm.title" placeholder="Título" class="edit-input">
      <input v-model="editForm.description" placeholder="Descripción" class="edit-input">
      <div class="edit-actions">
        <button @click="saveEdit" class="save-btn">Guardar</button>
        <button @click="cancelEdit" class="cancel-btn">Cancelar</button>
      </div>
    </div>
  </div>
</template>

<script>
import { ref, reactive } from 'vue'

export default {
  name: 'TodoItem',
  props: {
    todo: {
      type: Object,
      required: true
    }
  },
  emits: ['update', 'delete'],
  setup(props, { emit }) {
    const isEditing = ref(false)
    const editForm = reactive({
      title: '',
      description: ''
    })

    const toggleComplete = () => {
      emit('update', props.todo.id, { 
        ...props.todo, 
        completed: !props.todo.completed 
      })
    }

    const startEdit = () => {
      editForm.title = props.todo.title
      editForm.description = props.todo.description
      isEditing.value = true
    }

    const saveEdit = () => {
      emit('update', props.todo.id, {
        ...props.todo,
        title: editForm.title,
        description: editForm.description
      })
      isEditing.value = false
    }

    const cancelEdit = () => {
      isEditing.value = false
    }

    const handleDelete = () => {
      emit('delete', props.todo.id)
    }

    return {
      isEditing,
      editForm,
      toggleComplete,
      startEdit,
      saveEdit,
      cancelEdit,
      handleDelete
    }
  }
}
</script>

<style scoped>
.todo-item {
  border: 1px solid #ccc;
  padding: 15px;
  margin: 10px 0;
  border-radius: 5px;
}

.status {
  color: #666;
  font-size: 14px;
}

.actions, .edit-actions {
  margin-top: 10px;
}

.actions button, .edit-actions button {
  margin-right: 10px;
  padding: 5px 10px;
}

.edit-input {
  display: block;
  width: 100%;
  margin-bottom: 10px;
  padding: 8px;
}

.toggle-btn { background: #4CAF50; color: white; }
.edit-btn { background: #2196F3; color: white; }
.delete-btn { background: #f44336; color: white; }
.save-btn { background: #4CAF50; color: white; }
.cancel-btn { background: #757575; color: white; }
</style>