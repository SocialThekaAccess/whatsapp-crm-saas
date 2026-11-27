import api from './api';

const flowService = {
  getAll: () => api.get('/flows').then(r => r.data),
  getById: (id) => api.get(`/flows/${id}`).then(r => r.data),
  create: (data) => api.post('/flows', data).then(r => r.data),
  update: (id, data) => api.put(`/flows/${id}`, data).then(r => r.data),
  remove: (id) => api.delete(`/flows/${id}`).then(r => r.data),
  toggle: (id) => api.patch(`/flows/${id}/toggle`).then(r => r.data),
};

export default flowService;
