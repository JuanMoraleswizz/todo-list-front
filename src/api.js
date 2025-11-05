import axios from 'axios'

const api = axios.create({
  baseURL: 'http://localhost:8080'
})

export const todoApi = {
  getAll: () => api.get('/todos'),
  create: (todo) => api.post('/todos', todo),
  getById: (id) => api.get(`/todos/${id}`),
  update: (id, todo) => api.put(`/todos/${id}`, todo),
  delete: (id) => api.delete(`/todos/${id}`)
}