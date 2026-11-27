import api from './api';

const campaignService = {
  getAll: () => api.get('/campaigns').then(r => r.data),
  getById: (id) => api.get(`/campaigns/${id}`).then(r => r.data),
  create: (data) => api.post('/campaigns', data).then(r => r.data),
  update: (id, data) => api.put(`/campaigns/${id}`, data).then(r => r.data),
  remove: (id) => api.delete(`/campaigns/${id}`).then(r => r.data),
  launch: (id) => api.post(`/campaigns/${id}/launch`).then(r => r.data),
  pause: (id) => api.post(`/campaigns/${id}/pause`).then(r => r.data),
};

export default campaignService;
