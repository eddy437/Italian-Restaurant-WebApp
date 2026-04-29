import api from './api'

export const getAllDishes = async (params) => {
  const { data } = await api.get('/menu', { params })
  // Backend returns { success, count, data: [...] }
  return data.data || []
}

export const getDishById = async (id) => {
  const { data } = await api.get(`/menu/${id}`)
  return data.data
}

export const createDish = async (formData) => {
  const { data } = await api.post('/menu', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  })
  return data
}

export const updateDish = async (id, formData) => {
  const { data } = await api.put(`/menu/${id}`, formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  })
  return data
}

export const deleteDish = async (id) => {
  const { data } = await api.delete(`/menu/${id}`)
  return data
}
