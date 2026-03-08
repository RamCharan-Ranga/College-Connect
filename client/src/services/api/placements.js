import api from '../api';

export const placementsApi = {
  getStats: (academicYear) => api.get('/placement', { params: { academicYear } }),
  createStats: (data) => api.post('/placement', data),
  updateStats: (id, data) => api.put(`/placement/${id}`, data),
  deleteStats: (id) => api.delete(`/placement/${id}`),
};
