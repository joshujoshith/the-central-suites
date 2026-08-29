// Auth API service - wraps the /auth endpoints with clean functions.
import api from './api'

export const registerUser = (userData) => api.post('/auth/register', userData)

export const loginUser = (credentials) => api.post('/auth/login', credentials)

export const logoutUser = () => api.post('/auth/logout')

export const getCurrentUser = () => api.get('/auth/me')

export const updateProfile = (data) => api.put('/auth/profile', data)
