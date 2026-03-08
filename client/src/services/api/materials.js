import api from '../api';

export const materialsApi = {
  getAllMaterials: (params) => api.get('/materials', { params }),
  getMaterialById: (id) => api.get(`/materials/${id}`),
  createMaterial: (data) => api.post('/materials', data),
  updateMaterial: (id, data) => api.put(`/materials/${id}`, data),
  deleteMaterial: (id) => api.delete(`/materials/${id}`),
};
