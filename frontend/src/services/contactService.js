import api from './api';

const contactService = {
  getAll: (params = {}) => api.get('/contacts', { params }).then(r => r.data),
  getById: (id) => api.get(`/contacts/${id}`).then(r => r.data),
  create: (data) => api.post('/contacts', data).then(r => r.data),
  update: (id, data) => api.put(`/contacts/${id}`, data).then(r => r.data),
  remove: (id) => api.delete(`/contacts/${id}`).then(r => r.data),
  importContacts: (contacts) => api.post('/contacts/import', { contacts }).then(r => r.data),
};

export default contactService;
