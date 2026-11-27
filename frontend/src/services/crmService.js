import api from './api';

const crmService = {
  // Leads
  getLeads: (params = {}) => api.get('/crm/leads', { params }).then(r => r.data),
  getLeadById: (id) => api.get(`/crm/leads/${id}`).then(r => r.data),
  createLead: (data) => api.post('/crm/leads', data).then(r => r.data),
  updateLead: (id, data) => api.put(`/crm/leads/${id}`, data).then(r => r.data),
  deleteLead: (id) => api.delete(`/crm/leads/${id}`).then(r => r.data),
  // Tasks
  getTasks: () => api.get('/crm/tasks').then(r => r.data),
  createTask: (data) => api.post('/crm/tasks', data).then(r => r.data),
  updateTask: (id, data) => api.put(`/crm/tasks/${id}`, data).then(r => r.data),
};

export default crmService;
