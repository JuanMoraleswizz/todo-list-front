import axios from 'axios'

const baseURL = import.meta.env.VITE_DOCKER_ENV 
  ? "http://localhost:8080"
  : "/api"

const api = axios.create({
  baseURL
})

export const todoService = {
  async getAll() {
    const response = await api.get('/todos')
    return response.data
  },

  async create(todo) {
    const response = await api.post('/todos', todo)
    return response.data
  },

  async update(id, todo) {
    const response = await api.put(`/todos/${id}`, todo)
    return response.data
  },

  async delete(id) {
    await api.delete(`/todos/${id}`)
  }
}