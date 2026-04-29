import api from './api'

export const createBooking = async (bookingData) => {
  const { data } = await api.post('/bookings', bookingData)
  return data
}

export const getAllBookings = async (params) => {
  const { data } = await api.get('/bookings', { params })
  // Backend returns { success, count, data: [...] }
  return data.data || []
}

export const updateBooking = async (id, bookingData) => {
  const { data } = await api.put(`/bookings/${id}`, bookingData)
  return data
}

export const deleteBooking = async (id) => {
  const { data } = await api.delete(`/bookings/${id}`)
  return data
}
