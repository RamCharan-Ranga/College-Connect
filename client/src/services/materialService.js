import api from './api';

export const getMaterials = (params) => api.get('/materials', { params });
export const getMaterial = (id) => api.get(`/materials/${id}`);
export const createMaterial = (formData) =>
  api.post('/materials', formData, { headers: { 'Content-Type': 'multipart/form-data' } });
export const deleteMaterial = (id) => api.delete(`/materials/${id}`);
export const trackDownload = (id) => api.post(`/materials/${id}/download`);
