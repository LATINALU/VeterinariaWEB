import axios from 'axios'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000'

export const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token')
      window.location.href = '/login'
    }
    return Promise.reject(error)
  }
)

export const authAPI = {
  login: async (username: string, password: string) => {
    const formData = new FormData()
    formData.append('username', username)
    formData.append('password', password)
    const response = await api.post('/api/auth/login', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    })
    return response.data
  },
  register: async (data: any) => {
    const response = await api.post('/api/auth/register/client', data)
    return response.data
  },
  getCurrentUser: async () => {
    const response = await api.get('/api/auth/me')
    return response.data
  },
}

export const petsAPI = {
  getAll: async () => {
    const response = await api.get('/api/pets')
    return response.data
  },
  getById: async (id: number) => {
    const response = await api.get(`/api/pets/${id}`)
    return response.data
  },
  create: async (data: any) => {
    const response = await api.post('/api/pets', data)
    return response.data
  },
  update: async (id: number, data: any) => {
    const response = await api.put(`/api/pets/${id}`, data)
    return response.data
  },
}

export const appointmentsAPI = {
  getAll: async () => {
    const response = await api.get('/api/appointments')
    return response.data
  },
  create: async (data: any) => {
    const response = await api.post('/api/appointments', data)
    return response.data
  },
  update: async (id: number, data: any) => {
    const response = await api.put(`/api/appointments/${id}`, data)
    return response.data
  },
}

export const servicesAPI = {
  getAll: async () => {
    const response = await api.get('/api/services')
    return response.data
  },
}

export const veterinariansAPI = {
  getAll: async () => {
    const response = await api.get('/api/veterinarians')
    return response.data
  },
}
