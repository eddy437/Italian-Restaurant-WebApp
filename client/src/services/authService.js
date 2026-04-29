import api from './api'

export const login = async (email, password) => {
  const { data } = await api.post('/auth/login', { email, password })
  return data
}

export const logout = async () => {
  await api.post('/auth/logout')
  localStorage.removeItem('token')
}

export const refreshToken = async () => {
  const { data } = await api.post('/auth/refresh')
  return data
}

export const getMe = async () => {
  const { data } = await api.get('/auth/me')
  return data
}
