<template>
  <form @submit.prevent="handleSubmit" class="todo-form">
    <input 
      v-model="form.title" 
      placeholder="Título" 
      required
      class="form-input"
    >
    <input 
      v-model="form.description" 
      placeholder="Descripción"
      class="form-input"
    >
    <button type="submit" class="form-button">Agregar</button>
  </form>
</template>

<script>
import { reactive } from 'vue'

export default {
  name: 'TodoForm',
  emits: ['submit'],
  setup(props, { emit }) {
    const form = reactive({
      title: '',
      description: ''
    })

    const handleSubmit = () => {
      emit('submit', { ...form })
      form.title = ''
      form.description = ''
    }

    return {
      form,
      handleSubmit
    }
  }
}
</script>

<style scoped>
.todo-form {
  margin-bottom: 20px;
}

.form-input {
  margin-right: 10px;
  padding: 8px;
}

.form-button {
  padding: 8px 16px;
}
</style>