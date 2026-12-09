import api from './api'

const data = (p) => p.then((r) => r.data)

export const authService = {
  login: (username, password) => data(api.post('/auth/login', { username, password })),
  register: (username, password) => data(api.post('/auth/register', { username, password })),
  logout: () => data(api.post('/auth/logout')),
  me: () => data(api.get('/auth/me')),
}

export const doctorService = {
  list: () => data(api.get('/doctors')),
  get: (id) => data(api.get(`/doctors/${id}`)),
  availableSlots: (id) => data(api.get(`/doctors/${id}/slots`)),
}

export const predictionService = {
  symptoms: () => data(api.get('/symptoms')),
  predict: (symptoms) => data(api.post('/predict', { symptoms })),
}

export const appointmentService = {
  mine: () => data(api.get('/appointments')),
  book: (doctorId, slotId, date) => data(api.post('/appointments', { doctorId, slotId, date })),
  cancel: (id) => data(api.delete(`/appointments/${id}`)),
  profile: () => data(api.get('/profile')),
}

export const adminService = {
  stats: () => data(api.get('/admin/stats')),
  addDoctor: (name, specialization) => data(api.post('/admin/doctors', { name, specialization })),
  updateDoctor: (id, name, specialization) => data(api.put(`/admin/doctors/${id}`, { name, specialization })),
  deleteDoctor: (id) => data(api.delete(`/admin/doctors/${id}`)),
  slots: (doctorId) => data(api.get(`/admin/doctors/${doctorId}/slots`)),
  addSlot: (doctorId, startTime, endTime) => data(api.post(`/admin/doctors/${doctorId}/slots`, { startTime, endTime })),
  deleteSlot: (id) => data(api.delete(`/admin/slots/${id}`)),
  appointments: () => data(api.get('/admin/appointments')),
  cancelAppointment: (id) => data(api.delete(`/admin/appointments/${id}`)),
  patients: () => data(api.get('/admin/patients')),
  deletePatient: (id) => data(api.delete(`/admin/patients/${id}`)),
}
