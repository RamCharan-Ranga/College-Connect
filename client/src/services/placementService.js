import api from './api';

export const getPlacementStats = (params) => api.get('/placement', { params });
export const getLatestStats = () => api.get('/placement/latest');
export const upsertStats = (data) => api.post('/placement', data);
export const deleteStats = (id) => api.delete(`/placement/${id}`);
