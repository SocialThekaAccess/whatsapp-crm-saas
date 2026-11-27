import api from './api';

const workspaceService = {
  getCurrent: () => api.get('/workspaces/current').then(r => r.data),
  update: (data) => api.put('/workspaces/current', data).then(r => r.data),
  updateWhatsApp: (data) => api.put('/workspaces/current/whatsapp', data).then(r => r.data),
  getMembers: () => api.get('/workspaces/current/members').then(r => r.data),
  inviteMember: (data) => api.post('/workspaces/current/members', data).then(r => r.data),
  removeMember: (userId) => api.delete(`/workspaces/current/members/${userId}`).then(r => r.data),
};

export default workspaceService;
