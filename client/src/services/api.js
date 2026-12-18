import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  headers: {
    'Content-Type': 'application/json',
  },
})

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('taskflow_token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

export const authApi = {
  login: (credentials) => api.post('/auth/login', credentials),
  register: (details) => api.post('/auth/register', details),
}

export const taskApi = {
  list: () => api.get('/tasks'),
  create: (task) => api.post('/tasks', task),
  update: (id, changes) => api.put(`/tasks/${id}`, changes),
  remove: (id) => api.delete(`/tasks/${id}`),
}

export function getApiErrorMessage(error, fallback) {
  return error.response?.data?.message || error.message || fallback
}

export default api
