// Booking API service - wraps the /bookings endpoints with clean functions.
import api from './api'

// Create a room or event booking. payload: { type: 'room'|'event', ... }
export const createBooking = (payload) => api.post('/bookings', payload)

export const getMyBookings = () => api.get('/bookings/my')

export const getBookingById = (id) => api.get(`/bookings/${id}`)

export const cancelBooking = (id) => api.put(`/bookings/${id}/cancel`)
